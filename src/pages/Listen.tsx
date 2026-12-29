import { useEffect, useRef, useState } from 'react'
import { GENERAL_LINE } from '../data/copy'
import { attorney, listenWords, people, type ListenKind } from '../data/listen'
import { hasIcon, Icon } from '../icons'
import * as db from '../lib/db'
import type { Media } from '../lib/db'
import { clearListenMsg, listenLevel, startListening, stopListening, TALKS, useListening } from '../lib/listen'
import { when } from '../lib/packet'
import { Link } from '../lib/router'
import { Page, RouteCard } from '../ui'
import { Typed } from './Typed'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Always on screen while recording, on every page. */
export function ListenStrip() {
  const l = useListening()
  if (!l.on) return l.last ? ( // stopped on a page with no Listen card, so say where it went
    <section className="listening saved-strip" aria-label="Recording saved"><div>
      <strong>Recording saved</strong><Link className="btn second" to="/listen">Play it back</Link>
    </div></section>
  ) : null
  return (
    <section className="listening" aria-label="Listening now"><div>
      <strong><i aria-hidden="true" />Listening <span role="timer" aria-live="off">{clock(l.secs)}</span></strong>
      <button className="btn hot" onClick={() => stopListening()}>Stop and save</button>
    </div></section>
  )
}

/** Real sound level, newest on the right. */
function Wave() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const levels = Array<number>(24).fill(0)
    const t = setInterval(() => {
      levels.push(listenLevel()); levels.shift()
      ;[...(box.current?.children ?? [])].forEach((b, n) => { (b as HTMLElement).style.transform = `scaleY(${Math.max(0.08, levels[n]!)})` })
    }, 100)
    return () => clearInterval(t)
  }, [])
  return <div className="wave" ref={box} aria-hidden="true">{Array.from({ length: 24 }, (_, n) => <i key={n} />)}</div>
}
/** One thing to say at a time, taken from the topic's own questions. */
function Next({ lines, ask }: { lines: string[]; ask: boolean }) {
  const [n, setN] = useState(0)
  const line = lines[n % lines.length]!
  return <div className="next"><p>{ask ? 'Ask this next' : 'You can say'}</p><p className="say" aria-live="polite">{ask ? line : `"${line}"`}</p>
    {lines.length > 1 && <button className="btn" onClick={() => setN(n + 1)}>Next question</button>}</div>
}

export function MicLink() {
  return <Link className="mic" to="/listen"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" /></svg></span>Tap to listen</Link>
}
export const People = () => <ul className="people">{people.map((p) => <li key={p.name}><Link to={p.to}>{hasIcon(p.name) && <span><Icon name={p.name} /></span>}{p.name}</Link></li>)}</ul>

/** Sits at the top of each topic, so listening comes first and that topic's advice stays below it. */
export function ListenCard({ title, kind = 'ask', lines = [], list }: { title: string; kind?: ListenKind; lines?: string[]; list?: boolean }) {
  const l = useListening()
  const [no, setNo] = useState(false)
  const w = listenWords[kind]
  useEffect(() => clearListenMsg, [])
  return (
    <section className={l.on ? 'card listen on' : 'card listen'} aria-label="Listen">
      {l.on ? <>
        <div className="hear"><h2>I'm listening</h2><Wave /><p className="clock" aria-hidden="true">{clock(l.secs)}</p></div>
        {l.quiet && <p role="alert"><strong>I can't hear anything.</strong> Another app or a phone call may be using the microphone. End it, then stop and start again here.</p>}
        <p>{kind === 'note' ? 'Say:' : "Say this now, so it's on the recording:"}</p><p className="say">{kind === 'note' ? w.during : `"${w.during}"`}</p>
        {lines.length > 0 && <Next lines={lines} ask={kind === 'ask'} />}
        <p>More tips are below. Keep the app open and the screen on. Leaving the app stops and saves it.</p>
        {kind === 'ask' && <p>If someone new joins, tell them. If anyone says no, tap Stop and save.</p>}
      </> : no ? <>
        <h2>That's okay. Don't record.</h2>
        <p>You can say:</p><p className="say">"No problem. Could you write down the main points for me?"</p>
        <button className="btn second" onClick={() => setNo(false)}>Go back</button>
      </> : <>
        <h2>{kind === 'note' ? 'Record what happened' : kind === 'tell' ? 'Record the stop' : 'Before I listen'}</h2>
        <p>{w.lead}</p><p className="say">{kind === 'note' ? w.first : `"${w.first}"`}</p>
        <div className="stack">
          <button className="btn big hot" onClick={() => startListening(title)}>{w.button}</button>
          {kind === 'ask' && <button className="btn second" onClick={() => { clearListenMsg(); setNo(true) }}>They said no</button>}
        </div>
        <p className="saved">{w.rule}</p>
      </>}
      <p role="status"><strong>{l.on ? '' : l.msg}</strong></p>
      {!l.on && l.last && !list && <><h2>Play it back</h2><Recording m={l.last} changed={clearListenMsg} /></>}
      {!l.on && <Link className="back" to="/listen">Your recordings</Link>}
    </section>
  )
}

export function ListenPage({ who }: { who?: string }) {
  if (who === 'attorney') return (
    <Page title="Meeting an attorney" back={{ to: '/listen', label: 'Listen' }} line={GENERAL_LINE}>
      <ListenCard title="Attorney" lines={attorney.ask} />
      <p>{attorney.intro}</p>
      <h2>Questions to ask</h2><ul className="list">{attorney.ask.map((x) => <li key={x}>{x}</li>)}</ul>
      <h2>Watch for these</h2><ul className="list">{attorney.watch.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="source">These are general tips that an expert has not reviewed yet.</p>
      <h2>Talk to a person</h2>{attorney.routes.map((r) => <RouteCard key={r} id={r} />)}
    </Page>
  )
  return (
    <Page title="Listen with me" back={{ to: '/', label: 'Home' }} line={GENERAL_LINE}>
      <ListenCard title="Conversation" list />
      <h2>Pick a person for better questions</h2>
      <People />
      <Recordings />
      <details className="card" style={{ marginTop: 20 }}><summary><strong>Open this with your voice (iPhone)</strong></summary>
        <ol className="list"><li>Open the Shortcuts app and tap the plus sign.</li><li>Add the action called Open URLs.</li><li>Type this address: <strong style={{ overflowWrap: 'anywhere' }}>{location.origin}/listen</strong></li><li>Name the shortcut Wingman and save it.</li></ol>
        <p>Then say "Hey Siri, Wingman". This page opens, and you tap to start listening.</p></details>
      <h2>Keeping it private</h2>
      <p>Recordings stay on this device unless you choose to send one. If you ask us to turn a recording into text, we ask you first, every time. Anyone who can unlock this device can play your recordings and read the text.</p>
      <p>Phones and browsers can clear saved data without asking. Save a copy of anything you need.</p>
    </Page>
  )
}

function Recordings() {
  const { on, saved } = useListening()
  const [list, setList] = useState<Media[]>([])
  const [err, setErr] = useState('')
  const [n, setN] = useState(0)
  useEffect(() => {
    let live = true
    if (!on) db.listMedia(TALKS).then((l) => { if (live) setList(l.reverse()) }).catch(() => { if (live) setErr('This browser is blocking saved recordings. Try leaving private browsing.') })
    return () => { live = false }
  }, [on, saved, n])
  return <><h2>Your recordings</h2>{err ? <p role="alert">{err}</p> : !list.length && <p>Nothing saved yet.</p>}
    {!on && list.map((m) => <Recording key={m.id} m={m} changed={() => setN((x) => x + 1)} />)}</>
}

function Recording({ m, changed }: { m: Media; changed: () => void }) {
  const [url, setUrl] = useState('')
  const [msg, setMsg] = useState('')
  useEffect(() => { const u = URL.createObjectURL(m.blob); setUrl(u); return () => URL.revokeObjectURL(u) }, [m.blob])
  const label = `${m.step}, ${when(m.at)}`
  const name = `${m.step.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${m.at.slice(0, 16).replace(/[:T]/g, '-')}.${m.type.includes('mp4') ? 'm4a' : 'webm'}`
  const files = [new File([m.blob], name, { type: m.type.split(';')[0] })]
  return (
    <section className="card"><h3>{m.step}</h3><p>{when(m.at)}</p>
      {url && <audio src={url} controls preload="metadata" style={{ width: '100%' }} aria-label={`Recording: ${label}`} onError={() => setMsg('This phone could not play it here. Save a copy and open that.')} />}
      <p className="saved">No sound? Turn up the volume while it plays, and end any phone or voice call.</p>
      <div className="row" style={{ marginTop: 8 }}>
        {navigator.canShare?.({ files }) && <button className="btn" onClick={() => navigator.share({ files, title: m.step }).catch((e: Error) => { if (e.name !== 'AbortError') setMsg('Sharing did not work. Save a copy instead.') })}>Share…</button>}
        <a className="btn second" href={url || undefined} download={name}>Save a copy</a>
        <button className="btn second" aria-label={`Delete recording: ${label}`} onClick={async () => { if (confirm('Delete this recording from your device?')) { try { await db.deleteMedia(m.id); changed() } catch { setMsg('It could not be deleted. Try again.') } } }}>Delete</button>
      </div><p className="saved" role="status">{msg}</p>
      <Typed m={m} label={label} /></section>
  )
}
