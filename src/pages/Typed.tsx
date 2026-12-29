import { useEffect, useRef, useState } from 'react'
import * as db from '../lib/db'
import type { Media } from '../lib/db'
import { sendForText, textIsOn, tooLong } from '../lib/transcribe'

let code = '' // kept only until the app closes

/** Turn one recording into text. The person is asked every time, and "no" is just as easy as "yes". */
export function Typed({ m, label }: { m: Media; label: string }) {
  const [on, setOn] = useState(false)
  const [step, setStep] = useState<'' | 'ask' | 'busy'>('')
  const [typed, setTyped] = useState(code)
  const [words, setWords] = useState(m.words)
  const [msg, setMsg] = useState('')
  const box = useRef<HTMLHeadingElement>(null)
  useEffect(() => { let live = true; void textIsOn().then((x) => { if (live) setOn(x) }); return () => { live = false } }, [])
  useEffect(() => { if (step === 'ask') box.current?.focus() }, [step])
  const many = new Set(words?.map((w) => w.who)).size > 1
  const text = words?.map((w) => (many ? `Person ${w.who + 1}: ` : '') + w.text).join('\n\n') ?? ''
  const keep = async (next?: Media['words']) => {
    const { words: _, ...rest } = m
    await db.addMedia(next ? { ...rest, words: next } : rest)
    setWords(next)
  }
  const go = async () => {
    code = typed; setStep('busy'); setMsg('')
    const r = await sendForText(m.blob, code)
    if ('error' in r) { setMsg(r.error); setStep('ask'); return }
    try { await keep(r.words); setMsg('The text is saved on this phone.') } catch { setWords(r.words); setMsg('The text could not be saved. Copy it now.') }
    setStep('')
  }
  if (!on && !words) return null
  return <div className="typed">
    {words ? <details><summary><strong>Read what was said</strong></summary>
      <p><strong>Computers mishear things.</strong> Play the recording to check names, prices and dates.</p>
      {words.map((w, n) => <p key={n}>{many && <strong>Person {w.who + 1}: </strong>}{w.text}</p>)}
      <div className="row">
        <button className="btn" onClick={() => navigator.clipboard.writeText(text).then(() => setMsg('Copied.'), () => setMsg('It could not be copied. Press and hold the text instead.'))}>Copy the text</button>
        <button className="btn second" aria-label={`Delete the text: ${label}`} onClick={async () => { if (confirm('Delete this text? The recording stays.')) { try { await keep(); setMsg('The text is deleted.') } catch { setMsg('It could not be deleted. Try again.') } } }}>Delete the text</button>
      </div></details>
      : step === '' ? tooLong(m.blob) ? <p className="saved">This recording is too long to turn into text. About 10 minutes is the most for now.</p>
        : <button className="btn second" aria-label={`Turn into text: ${label}`} onClick={() => setStep('ask')}>Turn into text</button>
      : <form onSubmit={(e) => { e.preventDefault(); void go() }}>
        <h3 ref={box} tabIndex={-1}>Send this recording off your phone?</h3>
        <ul className="list">
          <li>It goes through our website to Deepgram, a company that turns speech into text.</li>
          <li>We tell Deepgram not to keep it or use it to train computers. We don't keep a copy.</li>
          <li>Only this recording is sent. The text comes back and is saved on this phone.</li>
          <li>If anyone in it said no to being recorded, don't send it.</li>
        </ul>
        <label htmlFor={`code-${m.id}`}>Tester code</label>
        <input id={`code-${m.id}`} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" autoCapitalize="none" required disabled={step === 'busy'} />
        <div className="stack" style={{ marginTop: 12 }}>
          <button className="btn" disabled={step === 'busy'}>{step === 'busy' ? 'Turning it into text…' : 'Yes, send it'}</button>
          {step === 'ask' && <button type="button" className="btn second" onClick={() => { setStep(''); setMsg('Not sent. It stays on this phone.') }}>No, keep it on my phone</button>}
        </div></form>}
    <p className="saved" role="status">{step === 'busy' ? 'This can take a minute. Keep the app open.' : msg}</p>
  </div>
}
