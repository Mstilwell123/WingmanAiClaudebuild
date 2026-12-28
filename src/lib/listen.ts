import { useSyncExternalStore } from 'react'
import * as db from './db'
import { onFlush } from './flush'

/** Conversation recordings share the media store under this ID, apart from accident records. */
export const TALKS = 'conversations'
const MAX = 2 * 60 * 60
const BACKUP = 30 // seconds between saves, so a crash loses little

export interface Listening { on: boolean; title: string; secs: number; msg: string; saved: number }
let state: Listening = { on: false, title: '', secs: 0, msg: '', saved: 0 }
const subs = new Set<() => void>()
const set = (next: Partial<Listening>) => { state = { ...state, ...next }; subs.forEach((f) => f()) }
export const useListening = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => state)
export const clearListenMsg = () => { if (state.msg) set({ msg: '' }) }

let finish: ((why?: string) => Promise<void>) | undefined
let starting = false
/** Runs across pages, so people can read any advice while it listens. */
export const stopListening = async (why?: string) => { await finish?.(why) }
onFlush(() => stopListening())
document.addEventListener('visibilitychange', () => { if (document.hidden) void stopListening('Listening stopped because you left the app or the screen turned off. What you had is saved.') })

export async function startListening(title: string) {
  if (starting || finish) return
  starting = true
  set({ msg: '' })
  try {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return set({ msg: 'Listening is not available in this browser. Take notes on paper instead.' })
    let stream: MediaStream
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { return set({ msg: 'The microphone is off or blocked. Allow it in your browser settings, or take notes on paper.' }) }
    const release = () => stream.getTracks().forEach((t) => t.stop())
    if (document.hidden) return release()
    const type = ['audio/mp4', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported(t))
    let rec: MediaRecorder
    try { rec = new MediaRecorder(stream, { ...(type && { mimeType: type }), audioBitsPerSecond: 48_000 }); rec.start(1000) } catch { release(); return set({ msg: 'Listening did not start. Take notes on paper instead.' }) }
    const id = db.uid(), at = db.now(), mime = rec.mimeType || type || 'audio/webm', began = Date.now()
    const chunks: Blob[] = []
    let reason: string | undefined
    let lock: WakeLockSentinel | undefined
    let last: Promise<unknown> = Promise.resolve()
    const save = () => (last = last.catch(() => {}).then(() => db.addMedia({ id, incidentId: TALKS, kind: 'audio', section: 'talk', step: title, at, type: mime, blob: new Blob(chunks, { type: mime }), sound: true })))
    const tick = setInterval(() => {
      const secs = Math.floor((Date.now() - began) / 1000)
      if (secs === state.secs) return
      set({ secs })
      if (secs >= MAX) void stopListening('Listening stopped at 2 hours. It is saved.')
      else if (secs % BACKUP === 0 && chunks.length) void save().catch(() => {})
    }, 500)
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
    const saved = new Promise<void>((ok) => {
      rec.onstop = async () => {
        clearInterval(tick)
        release()
        void lock?.release().catch(() => {})
        let msg = reason ?? 'Saved on this device.'
        try { if (!chunks.length) throw new Error('empty'); await save() } catch { msg = 'This was not fully saved. Your phone may be out of space. Write down what you remember now.' }
        finish = undefined
        set({ on: false, msg, saved: state.saved + 1 })
        ok()
      }
    })
    finish = (why) => { reason ??= why; if (rec.state !== 'inactive') rec.stop(); return saved }
    stream.getAudioTracks()[0]?.addEventListener('ended', () => void stopListening('The microphone was interrupted. What you had is saved.'))
    set({ on: true, title, secs: 0 })
    void navigator.wakeLock?.request('screen').then((l) => { if (rec.state === 'inactive') void l.release(); else lock = l }).catch(() => {}) // a sleeping screen would stop it
  } finally { starting = false }
}
