import { useEffect, useState } from 'react'
import { GENERAL_LINE } from '../data/copy'
import { attorney, listenWords, people, type ListenKind } from '../data/listen'
import * as db from '../lib/db'
import type { Media } from '../lib/db'
import { clearListenMsg, startListening, stopListening, TALKS, useListening } from '../lib/listen'
import { when } from '../lib/packet'
import { Link } from '../lib/router'
import { Page, RouteCard } from '../ui'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Always on screen while recording, on every page. */
export function ListenStrip() {
  const l = useListening()
  if (!l.on) return null
  return (
    <section className="listening" aria-label="Listening now"><div>
      <strong><i aria-hidden="true" />Listening <span role="timer" aria-live="off">{clock(l.secs)}</span></strong>
      <button className="btn" onClick={() => stopListening()}>Stop and save</button>
    </div></section>
  )
}

/** Sits at the top of each topic, so listening comes first and that topic's advice stays below it. */
export function ListenCard({ title, kind = 'ask' }: { title: string; kind?: ListenKind }) {
  const l = useListening()
  const [no, setNo] = useState(false)
  const w = listenWords[kind]
  useEffect(() => clearListenMsg, [])
  return (
    <section className="card listen" aria-label="Listen">
      {l.on ? <>
        <h2>● I'm listening</h2>
        <p>{kind === 'note' ? 'Say:' : "Say this now, so it's on the recording:"}</p><p className="say">{kind === 'note' ? w.during : `"${w.during}"`}</p>
        <p>Your questions and tips are below. Keep the app open and the screen on. Leaving the app stops and saves it.</p>
        {kind === 'ask' && <p>If someone new joins, tell them. If anyone says no, tap Stop and save.</p>}
      </> : no ? <>
        <h2>That's okay. Don't record.</h2>
        <p>You can say:</p><p className="say">"No problem. Could you write down the main points for me?"</p>
        <button className="btn second" onClick={() => setNo(false)}>Go back</button>
      </> : <>
        <h2>{kind === 'note' ? 'Record what happened' : 'Listen with me'}</h2>
        <p>{w.lead}</p><p className="say">{kind === 'note' ? w.first : `"${w.first}"`}</p>
        <div className="stack">
          <button className="btn big" onClick={() => startListening(title)}>{w.button}</button>
          {kind === 'ask' && <button className="btn second" onClick={() => { clearListenMsg(); setNo(true) }}>They said no</button>}
        </div>
        <p className="saved">{w.rule}</p>
      </>}
      <p role="status"><strong>{l.on ? '' : l.msg}</strong></p>
      {!l.on && <Link className="back" to="/listen">Your recordings</Link>}
    </section>
  )
}

export function ListenPage({ who }: { who?: string }) {
  if (who === 'attorney') return (
    <Page title="Meeting an attorney" back={{ to: '/listen', label: 'Listen' }} line={GENERAL_LINE}>
      <ListenCard title="Attorney" />
      <p>{attorney.intro}</p>
      <h2>Questions to ask</h2><ul className="list">{attorney.ask.map((x) => <li key={x}>{x}</li>)}</ul>
      <h2>Watch for these</h2><ul className="list">{attorney.watch.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="source">These are general tips that an expert has not reviewed yet.</p>
      <h2>Talk to a person</h2>{attorney.routes.map((r) => <RouteCard key={r} id={r} />)}
    </Page>
  )
  return (
    <Page title="Who are you talking to?" back={{ to: '/', label: 'Home' }} line={GENERAL_LINE}>
      <ul className="people">{people.map((p) => <li key={p.name}><Link className="btn second" to={p.to}>{p.name}</Link></li>)}</ul>
      <h2>Someone else</h2>
      <ListenCard title="Conversation" />
      <Recordings />
      <details className="card" style={{ marginTop: 20 }}><summary><strong>Open this with your voice (iPhone)</strong></summary>
        <ol className="list"><li>Open the Shortcuts app and tap the plus sign.</li><li>Add the action called Open URLs.</li><li>Type this address: <strong style={{ overflowWrap: 'anywhere' }}>{location.origin}/listen</strong></li><li>Name the shortcut Wingman and save it.</li></ol>
        <p>Then say "Hey Siri, Wingman". This page opens, and you tap to start listening.</p></details>
      <h2>Keeping it private</h2>
      <p>Recordings stay on this device. The app never uploads them, and it does not type out what was said. Anyone who can unlock this device can play them.</p>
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
      {url && <audio src={url} controls style={{ width: '100%' }} aria-label={`Recording: ${label}`} />}
      <div className="row" style={{ marginTop: 8 }}>
        {navigator.canShare?.({ files }) && <button className="btn" onClick={() => navigator.share({ files, title: m.step }).catch((e: Error) => { if (e.name !== 'AbortError') setMsg('Sharing did not work. Save a copy instead.') })}>Share…</button>}
        <a className="btn second" href={url || undefined} download={name}>Save a copy</a>
        <button className="btn second" aria-label={`Delete recording: ${label}`} onClick={async () => { if (confirm('Delete this recording from your device?')) { try { await db.deleteMedia(m.id); changed() } catch { setMsg('It could not be deleted. Try again.') } } }}>Delete</button>
      </div><p className="saved" role="status">{msg}</p></section>
  )
}
