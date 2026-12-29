import { StateLine, StateSection } from './State'
import { stateRules, states } from '../data/states'
import { useStateCode } from '../lib/state'
import { useCallback, useEffect, useRef, useState } from 'react'
import { avoidThis, claimGroup, claimSteps, detailGroups, fieldLabels, homeChecks, insurerList, insurersAsk, pressure, sayThis, sceneSteps } from '../data/accident'
import { ACCIDENT_LINE } from '../data/copy'
import * as db from '../lib/db'
import type { Incident, LogEntry, Media } from '../lib/db'
import { onFlush } from '../lib/flush'
import { buildPacket, stepTitle, when } from '../lib/packet'
import { go, Link } from '../lib/router'
import { looksSensitive, SENSITIVE_MSG } from '../lib/sensitive'
import { CallButton, Page, Sourced } from '../ui'
import { Camera } from './Camera'
import { ListenCard } from './Listen'
import { ContactButton } from './Contact'

const parts = [['scene', 'Scene'], ['details', 'Details'], ['talk', 'What to say'], ['home', 'At home'], ['packet', 'Packet']] as const
const SAVE_FAILED = 'Not saved. Your phone may be out of space. Write this down on paper too.'

export function Accident({ id, part }: { id?: string; part?: string }) {
  if (id === 'unsafe') return <Unsafe />
  if (!id) return <Start />
  return <Record_ id={id} part={part ?? 'safety'} />
}

function Unsafe() {
  return (
    <Page title="Your safety comes first" line={ACCIDENT_LINE}>
      <CallButton tel="911" className="btn big">Call 911</CallButton>
      <ul className="list" style={{ marginTop: 16 }}>
        <li>You can stop recording. You can stop talking to the other driver.</li>
        <li>If it is safe, wait in your car with the doors locked.</li>
        <li>If the car is not safe, move away from traffic and toward other people.</li>
        <li>You can finish the details later. What you saved is still here.</li>
      </ul>
      <button className="btn second" onClick={() => history.length > 1 ? history.back() : go('/accident')}>Go back</button>
    </Page>
  )
}

function Start() {
  const [list, setList] = useState<Incident[]>([])
  const [err, setErr] = useState('')
  useEffect(() => { db.listIncidents().then(setList).catch(() => setErr('This browser is blocking saved records. Try leaving private browsing.')) }, [])
  const start = async () => {
    try { const i = await db.createIncident(); void navigator.storage?.persist?.().catch(() => {}); go(`/accident/${i.id}/safety`) } catch { setErr(SAVE_FAILED) }
  }
  return (
    <Page title="Car accident" back={{ to: '/', label: 'All topics' }} line={ACCIDENT_LINE}>
      <div className="stack">
        <CallButton tel="911" className="btn big">Someone is hurt: call 911</CallButton>
        <button className="btn second big" onClick={start}>I was just in an accident</button>
        <ContactButton />
        <Link className="back" to="/emergency/known">Is someone you know part of the problem?</Link>
      </div>
      <p role="alert">{err}</p>
      {list.length > 0 && <><h2>Saved on this device</h2>{list.map((i) => (
        <section className="card" key={i.id}><h3>{when(i.createdAt)}</h3><p>{i.details.driverName?.value ? `Other driver: ${i.details.driverName.value}` : 'No driver details yet'}</p>
          <div className="row"><Link className="btn second" to={`/accident/${i.id}/${i.safe ? 'scene' : 'safety'}`}>Continue</Link><Link className="btn second" to={`/accident/${i.id}/home`}>After you get home</Link></div></section>
      ))}</>}
      <h2>What this helps with</h2>
      <ul className="list"><li>Scene video and safety first</li><li>Insurance, driver and witness data</li><li>Conversation and what to say</li><li>After you get home</li></ul>
      <p>Everything stays on this device until you choose to share it. It works without a signal after your first visit.</p>
      <StateLine topic="cat-85" />
      <StateSection topic="cat-85" />
    </Page>
  )
}

export interface PartProps { i: Incident; update: (f: (i: Incident) => void) => Promise<boolean>; media: Media[]; reload: () => Promise<void> }

function Record_({ id, part }: { id: string; part: string }) {
  const [i, setI] = useState<Incident | null>()
  const [media, setMedia] = useState<Media[]>([])
  const [err, setErr] = useState('')
  const [low, setLow] = useState(false)
  const reload = useCallback(async () => {
    try { setI((await db.getIncident(id)) ?? null); setMedia(await db.listMedia(id)); setLow(await db.storageIsLow()) } catch { setI(null) }
  }, [id])
  useEffect(() => { void reload() }, [reload])
  const update = useCallback(async (f: (i: Incident) => void) => {
    try { setI(await db.updateIncident(id, f)); setErr(''); return true } catch { setErr(SAVE_FAILED); return false }
  }, [id])
  const back = { to: '/accident', label: 'Car accident' }
  if (i === undefined) return <Page title="Car accident"><p role="status">Opening your record…</p></Page>
  if (i === null) return <Page title="We can't find that record" back={back}><p>It may have been deleted, or saved on another device or browser.</p></Page>
  const props: PartProps = { i, update, media, reload }
  if (part === 'safety' || !i.hurt || !i.safe) return <Safety {...props} />
  const body = { scene: <Scene {...props} />, details: <Details {...props} />, talk: <Talk {...props} />, home: <AtHome {...props} />, packet: <Packet {...props} /> }[part] ?? <Scene {...props} />
  const title = { scene: 'Scene', details: 'Details to collect', talk: 'What to say', home: 'After you get home', packet: 'Accident packet' }[part] ?? 'Scene'
  return (
    <Page title={title} back={back} line={ACCIDENT_LINE}>
      <nav className="tabs" aria-label="Accident steps">{parts.map(([p, l]) => <Link key={p} to={`/accident/${id}/${p}`} aria-current={p === part ? 'page' : undefined}>{l}</Link>)}</nav>
      {(part === 'scene' || part === 'details' || part === 'talk') && <ContactButton />}
      {err && <p role="alert"><strong>{err}</strong></p>}
      {low && <p role="alert"><strong>Storage is low on this device.</strong> Build and share your packet soon, or free up space.</p>}
      {body}
    </Page>
  )
}

function Safety({ i, update }: PartProps) {
  const [called, setCalled] = useState(false)
  if (!i.hurt) return (
    <Page title="Is anyone hurt?" line={ACCIDENT_LINE}><div className="stack">
      <button className="btn big" onClick={() => update((x) => { x.hurt = 'yes' })}>Yes, or I'm not sure</button>
      <button className="btn second big" onClick={() => update((x) => { x.hurt = 'no' })}>No one is hurt</button></div></Page>
  )
  if (i.hurt === 'yes' && !i.safe && !called) return (
    <Page title="Call 911 now" line={ACCIDENT_LINE}><div className="stack">
      <CallButton tel="911" className="btn big">Call 911</CallButton><p>Stay on the line and do what the dispatcher says. Everything else can wait.</p>
      <button className="btn second" onClick={() => setCalled(true)}>Help is on the way</button></div></Page>
  )
  return (
    <Page title="Are you safely away from traffic?" line={ACCIDENT_LINE}>
      <p>If the cars can't be moved, leave them. Move yourself and others off the road.</p><div className="stack">
        <button className="btn big" onClick={async () => { if (await update((x) => { x.safe = 'yes' })) go(`/accident/${i.id}/scene`) }}>I'm safely away from traffic</button>
        <button className="btn second big" onClick={async () => { if (await update((x) => { x.safe = 'no' })) go(`/accident/${i.id}/scene`) }}>I can't walk around safely</button></div></Page>
  )
}

export function PhotoButton({ i, section, step, reload, label }: { i: Incident; section: Media['section']; step: string; reload: () => Promise<void>; label: string }) {
  const [msg, setMsg] = useState('')
  return (
    <div>
      <label className="btn second file" style={{ margin: 0 }}>{label}
        <input type="file" accept="image/*" capture="environment" multiple onChange={async (e) => {
          const el = e.currentTarget
          const files = [...(el.files ?? [])].filter((f) => f.type.startsWith('image/'))
          try {
            for (const f of files) await db.addMedia({ id: db.uid(), incidentId: i.id, kind: 'photo', section, step, at: db.now(), type: f.type, blob: f })
            setMsg(files.length ? `${files.length} saved` : 'Please choose a photo.')
          } catch { setMsg(SAVE_FAILED) }
          el.value = ''
          await reload()
        }} /></label>
      <p className="saved" role="status">{msg}</p>
    </div>
  )
}

function Thumb({ m, reload }: { m: Media; reload: () => Promise<void> }) {
  const [url, setUrl] = useState('')
  useEffect(() => { const u = URL.createObjectURL(m.blob); setUrl(u); return () => URL.revokeObjectURL(u) }, [m.blob])
  const name = `${stepTitle(m.step)} ${m.kind}`
  return <li>{url && (m.kind === 'photo' ? <img src={url} alt={name} /> : <video src={url} controls muted={!m.sound} playsInline aria-label={name} />)}
    <p style={{ margin: 0 }}>{stepTitle(m.step)}{m.kind === 'video' && (m.sound ? ', with sound' : ', no sound')}<br />{when(m.at)}</p>
    <button className="btn second" aria-label={`Delete ${name}, ${when(m.at)}`} onClick={async () => { if (confirm('Delete this from your device?')) { await db.deleteMedia(m.id); await reload() } }}>Delete</button></li>
}
const Thumbs = ({ media, reload }: { media: Media[]; reload: () => Promise<void> }) =>
  media.length ? <><h2>Saved photos and videos</h2><ul className="thumbs">{media.map((m) => <Thumb key={m.id} m={m} reload={reload} />)}</ul></> : null

function Scene({ i, update, media, reload }: PartProps) {
  const scene = media.filter((m) => m.section === 'scene')
  if (i.safe !== 'yes') return (
    <>
      <p>Stay where you are safe. Take what you can from there and zoom in.</p>
      <PhotoButton i={i} section="scene" step="safe-spot" reload={reload} label="Take a photo from here" />
      <button className="btn second" onClick={() => update((x) => { x.safe = 'yes' })}>I'm now safely away from traffic</button>
      <Thumbs media={scene} reload={reload} />
    </>
  )
  return (
    <>
      <p>Take about a minute. Watch for cars, not just your screen.</p>
      <Camera i={i} update={update} reload={reload} />
      <h2>Or take photos</h2>
      <p>Skip anything you can't reach safely.</p>
      {sceneSteps.map((s) => (
        <section className="card" key={s.id}><h3>{s.title}</h3><p>{s.hint}</p>
          <PhotoButton i={i} section="scene" step={s.id} reload={reload} label={`Photo: ${s.title.toLowerCase()}`} /></section>
      ))}
      <Thumbs media={scene} reload={reload} />
    </>
  )
}

function Field({ k, label, i, update }: { k: string; label: string } & PartProps) {
  const [v, setV] = useState(i.details[k]?.value ?? '')
  const [state, setState] = useState('')
  const last = useRef(v)
  const latest = useRef(v)
  latest.current = v
  const save = useCallback(async () => {
    const value = latest.current
    if (value === last.current) return
    if (await update((x) => { if (value.trim()) x.details[k] = { value: value.trim(), at: db.now() }; else delete x.details[k] })) { last.current = value; setState('Saved') } else setState('Not saved')
  }, [k, update])
  useEffect(() => { const t = setTimeout(save, 500); return () => clearTimeout(t) }, [v, save])
  useEffect(() => { const off = onFlush(save); return () => { off(); void save() } }, [save])
  const at = i.details[k]?.at
  return <div><label htmlFor={k}>{label}</label>
    {k === 'crashWhat' ? <textarea id={k} value={v} onBlur={save} onChange={(e) => { setV(e.target.value); setState('') }} aria-describedby={`${k}-s`} />
      : <input id={k} type={k === 'driverPhone' ? 'tel' : k === 'driverEmail' ? 'email' : 'text'} autoComplete="off" value={v} onBlur={save} onChange={(e) => { setV(e.target.value); setState('') }} aria-describedby={`${k}-s`} />}
    {k === 'crashWhen' && !v && <button type="button" className="btn second" style={{ marginTop: 8 }} onClick={() => setV(when(db.now()))}>It just happened: use the time now</button>}
    <p id={`${k}-s`} className="saved">{state === 'Not saved' ? state : at ? `Saved ${when(at)}` : ''}</p></div>
}

function Details(p: PartProps) {
  const code = useStateCode()
  const share = code && stateRules[code]?.['cat-85']?.share
  const [loc, setLoc] = useState('')
  const { i, update } = p
  return (
    <>
      <details className="card"><summary><strong>What insurers ask for</strong></summary><Sourced items={insurerList} />
        <p>Every policy and state is different. Your insurer has the final list.</p></details>
      {share && <details className="card"><summary><strong>What to share with them in {states[code]}</strong></summary><ul className="list">{share.map((x) => <li key={x}>{x}</li>)}</ul></details>}
      <p>Get what you can. You can add the rest later.</p>
      <p>Tip: a photo of their insurance card and license is quicker than typing.</p>
      <PhotoButton i={i} section="scene" step="cards" reload={p.reload} label="Photo of their cards" />
      {detailGroups.map((g) => <fieldset key={g.title}><legend><h2>{g.title}</h2></legend>{g.fields.map(([k, l]) => <Field key={k} k={k} label={l} {...p} />)}</fieldset>)}
      <h2>Location</h2>
      <p>Off unless you turn it on. Saved only on this device.</p>
      {i.location ? <div className="row"><p>{i.location.lat.toFixed(5)}, {i.location.lon.toFixed(5)}. Saved {when(i.location.at)}.</p><button className="btn second" onClick={() => update((x) => { delete x.location })}>Remove location</button></div>
        : <button className="btn second" onClick={() => {
          if (!navigator.geolocation) return setLoc('This browser cannot share a location.')
          setLoc('Finding your location…')
          navigator.geolocation.getCurrentPosition(
            async (g) => { await update((x) => { x.location = { lat: g.coords.latitude, lon: g.coords.longitude, accuracy: g.coords.accuracy, at: db.now() } }); setLoc('') },
            () => setLoc('No location saved. Write down the street and nearest cross street in your notes.'), { enableHighAccuracy: true, timeout: 15000 })
        }}>Add my location once</button>}
      <p role="status">{loc}</p>
      <p>These details never leave this device unless you share your packet.</p>
    </>
  )
}

function NoteBox({ label, button, add }: { label: string; button: string; add: (text: string) => Promise<boolean> }) {
  const [v, setV] = useState('')
  const [msg, setMsg] = useState('')
  const latest = useRef(v)
  latest.current = v
  const addRef = useRef(add)
  addRef.current = add
  const save = useCallback(async () => {
    const text = latest.current.trim()
    if (!text) return
    if (looksSensitive(text)) return setMsg(SENSITIVE_MSG)
    latest.current = '' // claim it first, so a second tap can't save it twice
    if (await addRef.current(text)) { setV(''); setMsg('Saved') } else { latest.current = text; setMsg(SAVE_FAILED) }
  }, [])
  // Leaving the page or opening the dialer keeps a half-typed note.
  useEffect(() => { const off = onFlush(save); return () => { off(); void save() } }, [save])
  return <div><label>{label}<textarea value={v} onChange={(e) => { setV(e.target.value); setMsg('') }} /></label><p role="status" className="saved">{msg}</p><button className="btn" onClick={save}>{button}</button></div>
}
const names = { note: 'Note', call: 'Phone call', message: 'Message' }
function Entries({ items, remove }: { items: LogEntry[]; remove: (id: string) => void }) {
  return <>{items.map((n) => <section className="card" key={n.id}><h3>{names[n.kind]}, {when(n.at)}</h3><p style={{ whiteSpace: 'pre-wrap' }}>{n.text}</p>
    <button className="btn second" aria-label={`Delete ${names[n.kind]} from ${when(n.at)}`} onClick={() => confirm('Delete this entry?') && remove(n.id)}>Delete</button></section>)}</>
}

function Talk({ i, update }: PartProps) {
  return (
    <>
      <ListenCard title="Car accident" />
      <p>Take a slow breath. You don't have to settle anything here.</p>
      <h2>If they pressure you</h2>
      {pressure.map((p) => <section className="card" key={p.when}><h3>{p.when}</h3><p>{p.example}</p><p style={{ marginBottom: 4 }}>You can say:</p><p className="say">"{p.reply}"</p></section>)}
      <h2>What to say</h2><Sourced items={sayThis} />
      <h2>What to avoid</h2><Sourced items={avoidThis} />
      <h2>Write down what was said</h2><p>Notes made right away help, even if you recorded.</p>
      <NoteBox label="Your note" button="Save note" add={(text) => update((x) => { x.notes.push({ id: db.uid(), at: db.now(), kind: 'note', text }) })} />
      <Entries items={i.notes} remove={(id) => update((x) => { x.notes = x.notes.filter((n) => n.id !== id) })} />
    </>
  )
}

/** The DMV deadline for this crash, counted from when the record was started. */
function ReportDue({ i }: { i: Incident }) {
  const code = useStateCode()
  const r = code ? stateRules[code]?.['cat-85'] : undefined
  if (!r?.report) return null
  const due = new Date(new Date(i.createdAt).getTime() + r.report.hours * 3600_000).toISOString()
  return <section className="card" aria-label="DMV deadline"><h2 style={{ marginTop: 0 }}>{r.report.name}</h2>
    <p>If this crash must be reported, file by <strong>{when(due)}</strong>. We count {r.report.hours > 72 ? `${r.report.hours / 24} days` : `${r.report.hours} hours`} from when you started this record. If the crash was earlier, so is the deadline.</p>
    <a className="btn" href={r.read.url} target="_blank" rel="noreferrer">{r.read.label}</a></section>
}

function AtHome({ i, update, media, reload }: PartProps) {
  const [kind, setKind] = useState<'call' | 'message'>('call')
  return (
    <>
      <ReportDue i={i} />
      <p>Some damage only shows up later. Check in daylight, and add to this any day.</p>
      <h2>Check the car</h2>
      {homeChecks.map(([k, label]) => {
        const c = i.home[k]
        const set = (result: 'ok' | 'problem') => update((x) => { x.home[k] = { result, at: db.now() } })
        return <section className="card" key={k} role="group" aria-label={label}><h3>{label}</h3><div className="row">
          <button className={c?.result === 'ok' ? 'btn' : 'btn second'} aria-pressed={c?.result === 'ok'} onClick={() => set('ok')}>OK</button>
          <button className={c?.result === 'problem' ? 'btn' : 'btn second'} aria-pressed={c?.result === 'problem'} onClick={() => set('problem')}>Problem</button></div>
          <p className="saved">{c ? `Saved ${when(c.at)}` : ''}</p></section>
      })}
      <PhotoButton i={i} section="home" step="home" reload={reload} label="Add a photo or screenshot" />
      <Thumbs media={media.filter((m) => m.section === 'home')} reload={reload} />
      <h2>{claimGroup.title}</h2><Sourced items={claimSteps} />
      {claimGroup.fields.map(([k, l]) => <Field key={k} k={k} label={l} i={i} update={update} media={media} reload={reload} />)}
      <h2>Calls and messages</h2>
      <p>Log every contact, especially if their story changes or they ask you to skip insurance.</p>
      <div className="row" role="group" aria-label="Type of contact">{(['call', 'message'] as const).map((k) => <button key={k} className={kind === k ? 'btn' : 'btn second'} aria-pressed={kind === k} onClick={() => setKind(k)}>{names[k]}</button>)}</div>
      <NoteBox label="Who, when and what was said" button="Save to log" add={(text) => update((x) => { x.log.push({ id: db.uid(), at: db.now(), kind, text }) })} />
      <Entries items={i.log} remove={(id) => update((x) => { x.log = x.log.filter((n) => n.id !== id) })} />
      <StateLine topic="cat-85" />
      <StateSection topic="cat-85" />
    </>
  )
}

function Packet({ i, media }: PartProps) {
  const missing: string[] = insurersAsk.filter((k) => !i.details[k]?.value).map((k) => ({ driverName: "Other driver's name", driverPhone: "Other driver's phone", driverAddress: "Other driver's address", insurer: 'Their insurance company', policy: 'Their policy number', vehicle: 'Their car: year, make, model and color' } as Record<string, string>)[k] ?? fieldLabels[k]!)
  if (!media.some((m) => m.kind === 'photo')) missing.unshift('Photos')
  const [files, setFiles] = useState<File[]>()
  const [msg, setMsg] = useState('')
  const build = async () => {
    setMsg('Building…')
    try { setFiles(await buildPacket((await db.getIncident(i.id))!, await db.listMedia(i.id))); setMsg('Your packet is ready. Save a copy now.') } catch { setMsg('The packet could not be built. Free up some space and try again.') }
  }
  const save = (f: File) => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000) }
  const canShare = files && navigator.canShare?.({ files })
  return (
    <>
      <p>This gathers your details, notes, photos and checks into one file. Videos are saved beside it.</p>
      <p>{media.filter((m) => m.kind === 'photo').length} photos, {media.filter((m) => m.kind === 'video').length} videos, {Object.keys(i.details).length} details, {i.notes.length + i.log.length} notes.</p>
      {missing.length > 0 && <details className="card"><summary><strong>Insurers often ask for {missing.length} more {missing.length === 1 ? 'thing' : 'things'}</strong></summary>
        <ul className="list">{missing.map((m) => <li key={m}>{m}</li>)}</ul><p>Skip what doesn't apply. You can still build your packet.</p></details>}
      <button className="btn big" onClick={build}>{files ? 'Build it again' : 'Build Accident Packet'}</button>
      <p role="status" style={{ marginTop: 12 }}>{msg}</p>
      {files && <section className="card"><h2 style={{ marginTop: 0 }}>Save or share</h2>
        <p>It holds the other driver's private details. Share it only with your insurer, lawyer or police.</p>
        <div className="row">{canShare && <button className="btn" onClick={() => navigator.share({ files, title: 'Accident packet' }).catch((e: Error) => { if (e.name !== 'AbortError') setMsg('Sharing did not work. Save the files below instead.') })}>Share…</button>}
          {files.map((f) => <button key={f.name} className="btn second" onClick={() => save(f)}>Save {f.name}</button>)}</div></section>}
      <p><strong>Keep a copy somewhere else.</strong> Phones and browsers can clear saved data without asking, so don't leave the only copy here.</p>
      <h2>Delete this record</h2>
      <button className="btn second" onClick={async () => { if (confirm('Delete this record, with all photos, videos and notes, from this device?')) { await db.deleteIncident(i.id); go('/accident', true) } }}>Delete everything for this accident</button>
    </>
  )
}
