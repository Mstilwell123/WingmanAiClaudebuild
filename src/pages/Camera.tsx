import { useCallback, useEffect, useRef, useState } from 'react'
import { sceneSteps } from '../data/accident'
import * as db from '../lib/db'
import { onFlush } from '../lib/flush'
import type { PartProps } from './Accident'

const MAX = 90
/** Silent walkaround video. The microphone is never requested. */
export function Camera({ i, update, reload }: Pick<PartProps, 'i' | 'update' | 'reload'>) {
  const [on, setOn] = useState(false)
  const [step, setStep] = useState(0)
  const [secs, setSecs] = useState(0)
  const [msg, setMsg] = useState('')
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
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [on])
  useEffect(() => { if (secs >= MAX) void stop() }, [secs, stop])

  const start = async () => {
    if (finish.current) return
    setMsg('')
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return setMsg('Video is not available in this browser. Take photos below instead.')
    let stream: MediaStream
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }) } catch { return setMsg('The camera is off or blocked. Take photos below instead.') }
    if (!alive.current) return stream.getTracks().forEach((t) => t.stop())
    const type = ['video/mp4', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t))
    let rec: MediaRecorder
    try { rec = new MediaRecorder(stream, type ? { mimeType: type, videoBitsPerSecond: 2_500_000 } : undefined); rec.start(1000) } catch { stream.getTracks().forEach((t) => t.stop()); return setMsg('Video did not start. Take photos below instead.') }
    const at = db.now()
    const chunks: Blob[] = []
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
    const saved = new Promise<void>((done) => {
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop())
        finish.current = undefined
        let text = 'Video saved on this device.'
        try {
          if (!chunks.length) throw new Error('empty')
          const t = rec.mimeType || type || 'video/webm'
          await db.addMedia({ id: db.uid(), incidentId: i.id, kind: 'video', section: 'scene', step: 'walkaround', at, type: t, blob: new Blob(chunks, { type: t }) })
        } catch { text = 'The video was not saved. Your phone may be out of space. Take photos instead.' }
        if (alive.current) { setOn(false); setMsg(text); await reload() }
        done()
      }
    })
    finish.current = () => { if (rec.state !== 'inactive') rec.stop(); return saved }
    setStep(0); setSecs(0); setOn(true)
    if (view.current) { view.current.srcObject = stream; void view.current.play().catch(() => {}) }
  }
  const s = sceneSteps[step]
  const next = (done: boolean) => {
    if (done && s && !i.steps.includes(s.id)) void update((x) => { x.steps = [...new Set([...x.steps, s.id])] })
    setStep(step + 1)
  }
  return (
    <section aria-label="Walkaround video">
      <div className="camera" hidden={!on}>
        <video ref={view} muted playsInline aria-label="Camera view" />
        <div className="step" aria-live="polite">{s ? <><p><strong>{step + 1} of {sceneSteps.length}: {s.title}</strong></p><p>{s.hint}</p></> : <p><strong>That's everything.</strong> Tap Stop and save.</p>}</div>
      </div>
      {on ? <>
        <p style={{ marginTop: 8 }}><strong>● Recording video, no sound. {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</strong> Stops by itself at 1:30.</p>
        {s && <div className="row"><button className="btn" onClick={() => next(true)}>Got it, next</button><button className="btn second" onClick={() => next(false)}>Skip</button></div>}
        <button className="btn big" onClick={stop}>Stop and save</button>
      </> : <button className="btn big" onClick={start}>Start walkaround video</button>}
      <p role="status" className="saved">{msg}</p>
    </section>
  )
}
