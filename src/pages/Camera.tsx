import { useCallback, useEffect, useRef, useState } from 'react'
import { recordingNotice, recordingRule, sceneSteps } from '../data/accident'
import * as db from '../lib/db'
import { stopListening } from '../lib/listen'
import { onFlush } from '../lib/flush'
import type { PartProps } from './Accident'

const MAX = 90
/** Walkaround video. The microphone is only used after someone picks sound, and can be turned off while recording. */
export function Camera({ i, update, reload }: Pick<PartProps, 'i' | 'update' | 'reload'>) {
  const [on, setOn] = useState(false)
  const [step, setStep] = useState(0) // -1 is the spoken notice
  const [sound, setSound] = useState(false)
  const mic = useRef<MediaStreamTrack | undefined>(undefined)
  const [secs, setSecs] = useState(0)
  const [msg, setMsg] = useState('')
  const box = useRef<HTMLElement>(null)
  const view = useRef<HTMLVideoElement>(null)
  const finish = useRef<(() => Promise<void>) | undefined>(undefined)
  const alive = useRef(true)

  const stop = useCallback(async () => { await finish.current?.() }, [])
  useEffect(() => {
    alive.current = true
    const off = onFlush(stop)
    const hidden = () => { if (document.hidden) void stop() } // save before the phone suspends us
    document.addEventListener('visibilitychange', hidden)
    return () => { alive.current = false; off(); document.removeEventListener('visibilitychange', hidden); void stop() }
  }, [stop])
  useEffect(() => {
    if (!on) return
    box.current?.scrollIntoView({ block: 'start' }) // keep Stop and Turn sound off on the screen
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [on])
  useEffect(() => { if (secs >= MAX) void stop() }, [secs, stop])

  const start = async (wantSound: boolean) => {
    if (finish.current) return
    setMsg('')
    await stopListening('Listening stopped so the video could start. It is saved.')
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return setMsg('Video is not available in this browser. Take photos below instead.')
    let stream: MediaStream
    const open = (audio: boolean) => navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio })
    try { stream = await open(wantSound).catch((e) => { if (wantSound) return open(false); throw e }) } catch { return setMsg('The camera is off or blocked. Take photos below instead.') }
    if (!alive.current) return stream.getTracks().forEach((t) => t.stop())
    const type = ['video/mp4', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t))
    let rec: MediaRecorder
    try { rec = new MediaRecorder(stream, type ? { mimeType: type, videoBitsPerSecond: 2_500_000 } : undefined); rec.start(1000) } catch { stream.getTracks().forEach((t) => t.stop()); return setMsg('Video did not start. Take photos below instead.') }
    mic.current = stream.getAudioTracks()[0]
    const hasSound = !!mic.current
    if (wantSound && !hasSound) setMsg('The microphone is off or blocked. Recording without sound.')
    const at = db.now()
    const chunks: Blob[] = []
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
    const saved = new Promise<void>((done) => {
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop())
        finish.current = undefined
        mic.current = undefined
        let text = 'Video saved on this device.'
        try {
          if (!chunks.length) throw new Error('empty')
          const t = rec.mimeType || type || 'video/webm'
          await db.addMedia({ id: db.uid(), incidentId: i.id, kind: 'video', section: 'scene', step: 'walkaround', at, type: t, blob: new Blob(chunks, { type: t }), sound: hasSound })
        } catch { text = 'The video was not saved. Your phone may be out of space. Take photos instead.' }
        if (alive.current) { setOn(false); setMsg(text); await reload() }
        done()
      }
    })
    finish.current = () => { if (rec.state !== 'inactive') rec.stop(); return saved }
    setStep(hasSound ? -1 : 0); setSound(hasSound); setSecs(0); setOn(true)
    if (view.current) { view.current.srcObject = stream; void view.current.play().catch(() => {}) }
  }
  const soundOff = () => { if (mic.current) mic.current.enabled = false; setSound(false); if (step < 0) setStep(0) }
  const s = sceneSteps[step]
  const next = (done: boolean) => {
    if (done && s && !i.steps.includes(s.id)) void update((x) => { x.steps = [...new Set([...x.steps, s.id])] })
    setStep(step + 1)
  }
  return (
    <section ref={box} style={{ scrollMarginTop: 76 }} aria-label="Walkaround video">
      <div className="camera" hidden={!on}>
        <video ref={view} muted playsInline aria-label="Camera view" />
        <div className="step" aria-live="polite">{step < 0 ? <><p>Say this out loud now:</p><p className="say">"{recordingNotice}"</p></> : s ? <><p><strong>{step + 1} of {sceneSteps.length}: {s.title}</strong></p><p>{s.hint}</p></> : <p><strong>That's everything.</strong> Tap Stop and save.</p>}</div>
      </div>
      {on ? <>
        <p style={{ marginTop: 8 }}><strong>● {sound ? "I'm recording video and sound." : 'Recording video, no sound.'} {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</strong> Stops by itself at 1:30.</p>
        <div className="row" style={{ marginBottom: 8 }}>
          {step < 0 && <button className="btn" onClick={() => setStep(0)}>I said it, next</button>}
          {s && <><button className="btn" onClick={() => next(true)}>Got it, next</button><button className="btn second" onClick={() => next(false)}>Skip</button></>}
          {sound && <button className="btn second" onClick={soundOff}>Turn sound off</button>}
        </div>
        <button className="btn big" onClick={stop}>Stop and save</button>
      </> : <div className="stack">
        <button className="btn big" onClick={() => start(true)}>Start video with sound</button>
        <p>{recordingRule}</p>
        <button className="btn second" onClick={() => start(false)}>Start video without sound</button></div>}
      <p role="status" className="saved">{msg}</p>
    </section>
  )
}
