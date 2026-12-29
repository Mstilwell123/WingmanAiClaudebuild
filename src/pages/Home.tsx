import { useMemo, useState } from 'react'
import { categories, categoryHref, homeCards, routesFor, searchCategories, type Category } from '../data/categories'
import { GENERAL_LINE } from '../data/copy'
import { Icon } from '../icons'
import { Link } from '../lib/router'
import { GuideList, Page, RouteCard, Sourced } from '../ui'
import { guides, GUIDES_CHECKED } from '../data/guides'
import { scamTopics } from '../data/scams'
import { feelChecks, goodVisit } from '../data/feelings'
import { StateLine, StateSection } from './State'
import { changeOrder } from '../data/changeorder'
import { CarLesson } from './CarLesson'
import { RentLesson } from './RentLesson'
import { replacedByState, stateRules } from '../data/states'
import { useStateCode } from '../lib/state'
import { Practice } from './Practice'
import { Help } from './Help'
import { Feelings } from './Feelings'
import { listenKind } from '../data/listen'
import { ListenCard, MicLink, People } from './Listen'
import { isCrisis } from '../lib/guide'

const clusters = [...new Set(categories.map((c) => c.cluster))]
const CatLink = ({ c }: { c: Category }) => (
  <Link className="card" to={categoryHref(c)}><h3>{c.name}</h3><span>{c.subtopics.join(', ')}</span></Link>
)

export function Home() {
  const [q, setQ] = useState('')
  const [all, setAll] = useState(false)
  const found = useMemo(() => searchCategories(q), [q])
  const crisis = isCrisis(q)
  return (
    <Page look="home" title="Who are you talking to?" line={GENERAL_LINE}>
      <div className="hero"><p>I'll listen and help you know what to ask.</p><MicLink /></div>
      <People />
      <h2>Check it before you sign, pay or decide</h2>
      <Link className="btn second big" to="/check"><Icon name="search" />Help me figure this out</Link>
      <label htmlFor="q">Or search for a topic</label>
      <input id="q" type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
      <p className="saved" role="status">{q.trim() ? `${found.length} ${found.length === 1 ? 'topic' : 'topics'} found` : 'Try "medical", "accident" or "IRS called".'}</p>
      {crisis && <RouteCard id="crisis" note="If there is immediate danger, call 911." />}
      {q.trim() ? (
        found.length ? <ul className="grid">{found.map((c) => <li key={c.id}><CatLink c={c} /></li>)}</ul>
          : <section className="card"><h2>No match yet</h2><p>Try one or two simple words. If someone is pushing you to pay or decide right now, tap Scam help in the corner.</p><Link className="btn second" to="/category/cat-32">Find a trusted person to ask</Link></section>
      ) : (
        <>
          <ul className="grid">
            {homeCards.map((c) => (
              <li key={c.title}><Link className="card" to={c.href}><h2>{c.title}</h2>
                <ul className="rows">{c.rows.map((r) => <li key={r}>{r}</li>)}</ul></Link></li>
            ))}
          </ul>
          <button className="btn second" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Hide the full list' : `See all ${categories.length} topics`}</button>
          {all && clusters.map((cl) => (
            <section key={cl}><h2>{cl}</h2><ul className="grid">{categories.filter((c) => c.cluster === cl).map((c) => <li key={c.id}><CatLink c={c} /></li>)}</ul></section>
          ))}
        </>
      )}
    </Page>
  )
}

/** Every topic: the six phone scams, or a guide built from content/topics. */
export function CategoryPage({ c }: { c: Category }) {
  const ids = routesFor(c)
  const scam = scamTopics[c.id]
  const g = guides[c.id]
  const code = useStateCode()
  const gone = code && stateRules[code]?.[c.id] ? replacedByState[c.id] ?? [] : []
  const keep = (x: { text: string }) => !gone.includes(x.text)
  const paid = <Link className="btn second" to="/emergency/paid">I already sent money or shared details</Link>
  return (
    <Page title={c.name} back={{ to: '/', label: 'All topics' }} line={GENERAL_LINE}>
      <ListenCard title={c.name} kind={listenKind(c)} lines={!g || listenKind(c) === 'note' ? [] : listenKind(c) === 'tell' ? [g.say] : g.ask.map((x) => x.text)} />
      <StateLine topic={c.id} />
      {scam ? <>
        <p>{scam.intro}</p>
        {paid}
        <h2>Signs it is a scam</h2><Sourced items={scam.signs} />
        <h2>What to do</h2><Sourced items={scam.steps} />
      </> : g && <>
        <p>{g.intro}</p>
        {c.id === 'cat-57' && <CarLesson />}
        <RentLesson topic={c.id} />
        {c.tag === 'scam' && c.id !== 'cat-08' && paid}
        <section className="card" style={{ marginTop: 16 }}><h2 style={{ marginTop: 0 }}>What you can say</h2><p className="say">"{g.say}"</p></section>
        {goodVisit[c.id] && <><h2>What a good visit looks like</h2><ul className="list">{goodVisit[c.id]!.map((x) => <li key={x}>{x}</li>)}</ul></>}
        {feelChecks[c.id] && <Feelings checks={feelChecks[c.id]!} />}
        <h2>What to do</h2><GuideList items={g.do} />
        <h2>Questions to ask</h2><GuideList items={g.ask} />
        {c.id === 'cat-37' && <section aria-label="Change orders"><h2>If they find extra work: get a change order</h2>
          <p>{changeOrder.intro}</p>
          <div className="card"><h3>It should show</h3><ul className="list">{changeOrder.must.map((x) => <li key={x}>{x}</li>)}</ul><p style={{ margin: 0 }}>{changeOrder.example}</p></div>
          <p className="say">"{changeOrder.say}"</p>
          <p>{changeOrder.contract}</p></section>}
        {g.facts.length > 0 && <><h2>Good to know</h2><GuideList items={g.facts.filter(keep)} /></>}
        <StateSection topic={c.id} varies={g.varies} />
        <h2>Watch for these</h2><GuideList items={g.watch.filter(keep)} />
        <p className="source">Lines with a source link were matched to that page on {GUIDES_CHECKED}. Other lines are general tips that an expert has not reviewed yet.</p>
      </>}
      <Practice topic={c.id} />
      <Help topic={c.id} routes={ids} />
    </Page>
  )
}
