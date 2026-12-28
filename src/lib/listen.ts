import { useSyncExternalStore } from 'react'
import * as db from './db'
import type { Media } from './db'
import { onFlush } from './flush'

/** Conversation recordings share the media store under this ID, apart from accident records. */
export const TALKS = 'conversations'
const MAX = 2 * 60 * 60
const BACKUP = 30 // seconds between saves, so a crash loses little

export interface Listening { on: boolean; title: string; secs: number; msg: string; saved: number; quiet: boolean; last?: Media }
let state: Listening = { on: false, title: '', secs: 0, msg: '', saved: 0, quiet: false }
const subs = new Set<() => void>()
const set = (next: Partial<Listening>) => { state = { ...state, ...next }; subs.forEach((f) => f()) }
export const useListening = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => state)
export const clearListenMsg = () => { if (state.msg || state.last) set({ msg: '', last: undefined }) }

let finish: ((why?: string) => Promise<void>) | undefined
let starting = false
let meter: AnalyserNode | undefined
let ear: AnalyserNode | undefined // holds over half a second, so checks every half second miss nothing
/** How loud the room is right now, 0 to 1. Shows people the microphone really hears them. */
export function listenLevel(): number {
  if (!meter) return 0
  const d = new Uint8Array(meter.fftSize)
  meter.getByteTimeDomainData(d)
  return Math.min(1, Math.sqrt(d.reduce((t, x) => t + ((x - 128) / 128) ** 2, 0) / d.length) * 5)
}
/** True when the microphone gives pure silence. Another app, such as a phone or voice call, can hold it while we record nothing. */
function silent(): boolean {
  if (!ear) return false
  const d = new Float32Array(ear.fftSize)
  ear.getFloatTimeDomainData(d)
  return d.every((x) => Math.abs(x) < 0.0005)
}
/** Runs across pages, so people can read any advice while it listens. */
export const stopListening = async (why?: string) => { await finish?.(why) }
onFlush(() => stopListening())
document.addEventListener('visibilitychange', () => { if (document.hidden) void stopListening('Listening stopped because you left the app or the screen turned off. What you had is saved.') })

export async function startListening(title: string) {
  if (starting || finish) return
  starting = true
  set({ msg: '', last: undefined, quiet: false })
  let ctx: AudioContext | undefined
  try { ctx = new AudioContext(); void ctx.resume() } catch { /* no moving bars */ } // must start inside the tap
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
    try { if (ctx) { meter = ctx.createAnalyser(); meter.fftSize = 4096; ear = ctx.createAnalyser(); ear.fftSize = 32768; const src = ctx.createMediaStreamSource(stream); src.connect(meter); src.connect(ear) } } catch { meter = ear = undefined } // only for the moving bars
    let reason: string | undefined
    let lock: WakeLockSentinel | undefined
    let queue: Promise<unknown> = Promise.resolve()
    const save = () => (queue = queue.catch(() => {}).then(() => db.addMedia({ id, incidentId: TALKS, kind: 'audio', section: 'talk', step: title, at, type: mime, blob: new Blob(chunks, { type: mime }), sound: true })))
    let heard = false, checks = 0
    const tick = setInterval(() => {
      if (ear?.context.state === 'running') { // otherwise we can't tell, so don't alarm anyone
        checks++; if (!silent()) heard = true }
      const quiet = !heard && checks >= 10 // about 5 seconds of nothing at all
      if (quiet !== state.quiet) set({ quiet })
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
        meter = ear = undefined
        void ctx?.close().catch(() => {})
        release()
        void lock?.release().catch(() => {})
        let msg = state.quiet ? "Saved, but I didn't hear any sound. Another app or a phone call may have been using the microphone. Play it to check." : reason ?? 'Saved on this device.'
        let last: Media | undefined
        try { if (!chunks.length) throw new Error('empty'); await save(); last = (await db.listMedia(TALKS)).find((m) => m.id === id) } catch { msg = 'This was not fully saved. Your phone may be out of space. Write down what you remember now.' }
        finish = undefined
        set({ on: false, msg, last, quiet: false, saved: state.saved + 1 })
        ok()
      }
    })
    finish = (why) => { reason ??= why; if (rec.state !== 'inactive') rec.stop(); return saved }
    stream.getAudioTracks()[0]?.addEventListener('ended', () => void stopListening('The microphone was interrupted. What you had is saved.'))
    set({ on: true, title, secs: 0 })
    void navigator.wakeLock?.request('screen').then((l) => { if (rec.state === 'inactive') void l.release(); else lock = l }).catch(() => {}) // a sleeping screen would stop it
  } finally { starting = false; if (!finish) void ctx?.close().catch(() => {}) }
}
