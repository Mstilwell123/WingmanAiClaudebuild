import { useState } from 'react'
import { categoryById } from '../data/categories'
import { topics } from '../data/medical'
import { stateRules, states } from '../data/states'
import { go, Link } from '../lib/router'
import { setState, useStateCode } from '../lib/state'
import { CallButton, Page } from '../ui'

function StatePicker({ label, button, onDone }: { label: string; button: string; onDone?: () => void }) {
  const [v, setV] = useState(useStateCode() ?? '')
  const [missing, setMissing] = useState(false)
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (!v) return setMissing(true); setState(v); onDone?.() }}>
      <label htmlFor="state">{label}</label>
      <select id="state" value={v} aria-describedby={`$"state"-help`} onChange={(e) => { setV(e.target.value); setMissing(false) }}>
        <option value="">Choose a state</option>
        {Object.entries(states).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
      </select>
      <p id={`$"state"-help`} className="saved" role="status">{missing ? 'Choose a state first.' : 'Pick the state where this is happening.'}</p>
      <button className="btn">{button}</button>
    </form>
  )
}

/** The first screen, once. Skipping is always possible, and links straight to a page never wait on it. */
export function FirstState() {
  return (
    <Page title="What state are you in?">
      <p>Laws differ by state. We'll show your state's rules where we have them.</p>
      <StatePicker label="Your state" button="Continue" />
      <button className="btn second" style={{ marginTop: 16 }} onClick={() => setState('skip')}>Skip for now</button>
      <p style={{ marginTop: 16 }}>Your answer stays on this phone. You can change it any time at the top of the screen.</p>
      <p>This app is general information, not legal or medical advice, and laws can change. <Link to="/terms">Read the terms and disclaimer</Link></p>
    </Page>
  )
}

export function Settings() {
  const code = useStateCode()
  return (
    <Page title="Settings" back={{ to: '/', label: 'All topics' }}>
      <h2>Your state</h2>
      <p>{code ? `The app is set to ${states[code]}.` : 'No state is set yet.'} This stays on this phone.</p>
      <StatePicker label="Change your state" button="Save" onDone={() => go('/')} />
      <h2>Where we have state rules</h2>
      <ul className="list">{[...new Set(Object.values(stateRules).flatMap(Object.keys))].map((t) => (
        <li key={t}>{categoryById(t)?.name ?? topics.find((x) => x.slug === t)?.title}: {Object.keys(stateRules).filter((k) => stateRules[k]![t]).map((k) => states[k]).sort().join(' and ')}</li>))}</ul>
      <p>Every other topic is general information for now, and says so at the top.</p>
      <h2>Terms</h2><Link className="btn second" to="/terms">Terms and disclaimer</Link>
    </Page>
  )
}

/** On every topic page: which state's law is showing, or that the page is general. Switching happens right here. */
export function StateLine({ topic }: { topic: string }) {
  const code = useStateCode()
  const [open, setOpen] = useState(false)
  const name = code && states[code]
  const own = !!code && !!stateRules[code]?.[topic]
  const ask = !code && Object.values(stateRules).some((r) => r[topic])
  return (
    <section className="card state" aria-label="Which state">
      {!ask && <p><strong>{own ? `According to ${name} law` : name ? `Your state: ${name}` : 'General information'}</strong><br />
        {own ? `The state rules on this page are for ${name}. If this is happening in another state, change it.`
          : name ? `This page is general information. We haven't added ${name} law here yet.` : 'Laws differ by state, and no state is set.'}</p>}
      {ask || open
        ? <StatePicker label="What state is this happening in?" button="Use this state" onDone={() => setOpen(false)} />
        : <button className="btn second" onClick={() => setOpen(true)}>{name ? 'Change state' : 'Choose a state'}</button>}
    </section>
  )
}

export function StateSection({ topic, varies }: { topic: string; varies?: string }) {
  const code = useStateCode()
  const r = code ? stateRules[code]?.[topic] : undefined
  if (!r) return varies ? (
    <><h2>{code ? `Rules in ${states[code]}` : 'Rules vary by state'}</h2>
      <p>{varies}{code && ` We haven't added ${states[code]}'s rules for this yet, so check with a state office.`}</p></>
  ) : null
  return (
    <section aria-label={`In ${states[code!]}`}><h2>In {states[code!]}: {r.title}</h2>
      <p>{r.intro}</p>
      {r.notices.map((n, k) => <div className="card" key={n.name}><h3>{k + 1}. {n.name}</h3><p style={{ margin: 0 }}>{n.text}</p></div>)}
      <a className="btn second" href={r.read.url} target="_blank" rel="noreferrer">{r.read.label}</a>
      <h3 style={{ marginTop: 20 }}>{r.moreTitle ?? `Your rights in ${states[code!]}`}</h3>
      <ul className="list">{r.rights.map((x) => <li key={x}>{x}</li>)}</ul>
      <p>{r.board.ask}</p>
      <CallButton tel={r.board.tel}>Call {r.board.tel}</CallButton>
      <p className="source" style={{ marginTop: 12 }}>Checked {r.checked}. Source: {r.sources.map((s, n) => <span key={s.url}>{n > 0 && ' '}<a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></span>)}</p>
    </section>
  )
}
