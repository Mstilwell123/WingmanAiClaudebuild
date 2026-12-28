import { helpFor } from '../data/help'
import { funnel, partnerLink, partners, partnersFor } from '../data/partners'
import type { RouteId } from '../data/routes'
import { useStateCode } from '../lib/state'
import { RouteCard } from '../ui'

/** Where to go next: a chosen partner, the exact page for this topic, then people to call. */
export function Help({ topic, routes, list = partners, f = funnel }: { topic: string; routes: readonly RouteId[]; list?: typeof partners; f?: typeof funnel }) {
  const code = useStateCode()
  const pages = helpFor(topic, code)
  return (
    <>
      {partnersFor(topic, code, list, f).map((p) => (
        <section className="card" key={p.id} aria-label="Partner"><h2 style={{ marginTop: 0 }}>{p.name}</h2><p>{p.what}</p>
          <a className="btn" href={partnerLink(p, topic, code, f)} target="_blank" rel="sponsored noopener">Contact {p.name}</a>
          <p className="saved" style={{ marginTop: 12 }}>Partner link. Pragvance, the company behind WingmanAI, may be paid if you use it. {p.url ? 'The link carries our ID, not your name.' : `The link tells them your topic${code ? ' and state' : ''}, not your name.`}</p></section>))}
      {pages.length > 0 && <><h2>Go straight to it</h2>{pages.map((h) => (
        <section className="card" key={h.url}><h3>{h.name}</h3><p>{h.what}</p>
          <a className="btn second" href={h.url} target="_blank" rel="noreferrer">Open this page<span className="sr"> about {h.name}</span></a></section>))}</>}
      <h2>Talk to a person</h2>
      {routes.map((id) => <RouteCard key={id} id={id} />)}
    </>
  )
}
