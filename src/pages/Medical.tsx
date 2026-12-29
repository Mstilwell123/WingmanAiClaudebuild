import { topics } from '../data/medical'
import { MEDICAL_LINE } from '../data/copy'
import { Link } from '../lib/router'
import { CallButton, Page, RouteCard, Sourced } from '../ui'
import { ListenCard } from './Listen'
import { StateLine, StateSection } from './State'
import { Practice } from './Practice'
import { Help } from './Help'
import { stateRules } from '../data/states'
import { useStateCode } from '../lib/state'

export function Medical({ slug }: { slug?: string }) {
  const code = useStateCode()
  if (slug === 'emergency') return (
    <Page title="Is this an emergency?" back={{ to: '/medical', label: 'Medical' }} line={MEDICAL_LINE}>
      <section className="card"><h2>A medical emergency</h2><p>If you think it might be one, treat it as one. You do not need to be sure.</p><CallButton tel="911" className="btn big">Call 911</CallButton></section>
      <h2>A mental health crisis</h2>
      <RouteCard id="crisis" note="If there is immediate danger, call 911." />
    </Page>
  )
  const t = topics.find((x) => x.slug === slug)
  if (!t) return (
    <Page title="Medical" back={{ to: '/', label: 'All topics' }} line={MEDICAL_LINE}>
      <Link className="btn big" to="/medical/emergency">Is this an emergency?</Link>
      <ul className="grid">{topics.map((x) => <li key={x.slug}><Link className="card" to={`/medical/${x.slug}`}><h2>{x.title}</h2><span>{x.intro}</span></Link></li>)}</ul>
    </Page>
  )
  return (
    <Page title={t.title} back={{ to: '/medical', label: 'Medical' }} line={MEDICAL_LINE}>
      <Link className="btn second" to="/medical/emergency">Is this an emergency?</Link>
      <ListenCard title={t.title} lines={t.ask.map((x) => x.text)} />
      <StateLine topic={t.slug} />
      <p style={{ marginTop: 12 }}>{t.intro}</p>
      {t.variesByState && !(code && stateRules[code]?.[t.slug]) && <p><strong>Rules vary by state.</strong> Ask what applies where you live.</p>}
      <h2>Questions to ask</h2><Sourced items={t.ask} />
      <h2>What to have ready</h2><Sourced items={t.bring} />
      <StateSection topic={t.slug} />
      <h2>Watch for these</h2><Sourced items={t.flags} />
      <Practice topic={t.slug} />
      <Help topic={t.slug} routes={t.routes} />
    </Page>
  )
}
