import type { ReactNode } from 'react'
import { routes, type Route, type RouteId } from './data/routes'
import { sources as medSources, type Item } from './data/medical'
import { accidentSources } from './data/accident'
import { guideSources, type GuideItem } from './data/guides'
import { scamSources } from './data/scams'
import { Link } from './lib/router'
import { flushThenDial } from './lib/flush'

export function Page({ title, children, back, line, look }: { look?: string; title: string; children: ReactNode; back?: { to: string; label: string }; line?: string }) {
  return (
    <main id="main" className={look}>
      {back && <Link className="back" to={back.to}>‹ {back.label}</Link>}
      <h1 tabIndex={-1}>{title}</h1>
      {children}
      {line && <><p className="line">{line}</p><p>Laws and facts can change. <Link to="/terms">Terms and disclaimer</Link></p></>}
    </main>
  )
}
/** Saves anything in progress, then opens the phone's dialer. */
export function CallButton({ tel, children, className = 'btn' }: { tel: string; children: ReactNode; className?: string }) {
  return <a className={className} href={`tel:${tel}`} onClick={(e) => { e.preventDefault(); void flushThenDial(tel) }}>{children}</a>
}
export function RouteCard({ id, note }: { id: RouteId; note?: string }) {
  const r: Route = routes[id]
  return (
    <section className="card">
      <h3>{r.name}</h3>
      <p>{r.what}</p>
      {r.hours && <p>Hours: {r.hours}</p>}
      {note && <p><strong>{note}</strong></p>}
      <div className="row">
        {r.tel && <CallButton tel={r.tel}>Call {r.tel}</CallButton>}
        {r.sms && <a className="btn second" href={`sms:${r.sms}`}>Text {r.sms}</a>}
        {r.url && <a className="btn second" href={r.url} target="_blank" rel="noreferrer" aria-label={`${r.open ?? 'Open website'}: ${r.name}`}>{r.open ?? 'Open website'}</a>}
      </div>
    </section>
  )
}
export function Sourced({ items }: { items: Item[] }) {
  const all = { ...medSources, ...accidentSources, ...scamSources }
  const used = [...new Set(items.map((i) => i.source))]
  return (
    <>
      <ul className="list">{items.map((i) => <li key={i.text}>{i.text}</li>)}</ul>
      <p className="source">Source: {used.map((s, n) => <span key={s}>{n > 0 && ' '}<a href={all[s]!.url} target="_blank" rel="noreferrer">{all[s]!.name}</a></span>)}</p>
    </>
  )
}
/** Each checked line carries its own link, so it can be checked one by one. */
export function GuideList({ items }: { items: GuideItem[] }) {
  return (
    <ul className="list">{items.map((i) => {
      const s = i.source ? guideSources[i.source] : undefined
      return <li key={i.text}>{i.text}{s && <span className="source"> <a href={s.url} target="_blank" rel="noreferrer" aria-label={`Source: ${s.org}, ${s.title}`}>Source: {s.org}</a></span>}</li>
    })}</ul>
  )
}
