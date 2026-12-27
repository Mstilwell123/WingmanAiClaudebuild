import { useMemo, useState } from 'react'
import { categories, categoryHref, homeCards, routesFor, searchCategories, type Category } from '../data/categories'
import { GENERAL_LINE } from '../data/copy'
import { Link } from '../lib/router'
import { Page, RouteCard, Sourced } from '../ui'
import { scamTopics } from '../data/scams'
import { isCrisis } from '../lib/guide'

const clusters = [...new Set(categories.map((c) => c.cluster))]
const CatLink = ({ c }: { c: Category }) => (
  <Link className="card" to={categoryHref(c)}><h3>{c.name}</h3><span>{c.subtopics.join(', ')}</span>{!c.live && <p className="soon">Coming soon</p>}</Link>
)

export function Home() {
  const [q, setQ] = useState('')
  const [all, setAll] = useState(false)
  const found = useMemo(() => searchCategories(q), [q])
  const crisis = isCrisis(q)
  return (
    <Page title="Check it before you sign, pay or decide" line={GENERAL_LINE}>
      <Link className="btn big" to="/check">Help me figure this out</Link>
      <label htmlFor="q">Or search for a topic</label>
      <input id="q" type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
      <p className="saved" role="status">{q.trim() ? `${found.length} ${found.length === 1 ? 'topic' : 'topics'} found` : 'Try "medical", "accident" or "IRS called".'}</p>
      {crisis && <RouteCard id="crisis" note="If there is immediate danger, call 911." />}
      {q.trim() ? (
        found.length ? <ul className="grid">{found.map((c) => <li key={c.id}><CatLink c={c} /></li>)}</ul>
          : <section className="card"><h2>No match yet</h2><p>Try one or two simple words. If someone is pushing you to pay or decide right now, use the scam button below.</p><Link className="btn second" to="/category/cat-32">Find a trusted person to ask</Link></section>
      ) : (
        <>
          <ul className="grid">
            {homeCards.map((c) => (
              <li key={c.title}><Link className="card" to={c.href}><h2>{c.title}</h2>
                <ul className="rows">{c.rows.map((r) => <li key={r}>{r}</li>)}</ul>{!c.live && <p className="soon">Coming soon</p>}</Link></li>
            ))}
          </ul>
          <button className="btn second" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Hide the full list' : 'See all 85 topics'}</button>
          {all && clusters.map((cl) => (
            <section key={cl}><h2>{cl}</h2><ul className="grid">{categories.filter((c) => c.cluster === cl).map((c) => <li key={c.id}><CatLink c={c} /></li>)}</ul></section>
          ))}
        </>
      )}
    </Page>
  )
}

/** Finished scam topics show their content. A topic that isn't ready gives no coaching, only a person to talk to. */
export function CategoryPage({ c }: { c: Category }) {
  const ids = routesFor(c)
  const scam = scamTopics[c.id]
  if (scam) return (
    <Page title={c.name} back={{ to: '/', label: 'All topics' }} line={GENERAL_LINE}>
      <p>{scam.intro}</p>
      <Link className="btn second" to="/emergency/paid">I already sent money or shared details</Link>
      <h2>Signs it is a scam</h2><Sourced items={scam.signs} />
      <h2>What to do</h2><Sourced items={scam.steps} />
      <h2>Talk to a person</h2>{ids.map((id) => <RouteCard key={id} id={id} />)}
    </Page>
  )
  return (
    <Page title={c.name} back={{ to: '/', label: 'All topics' }} line={GENERAL_LINE}>
      <p><strong>Coming soon.</strong> We have not finished this topic, so we won't guess. Here is who can help now.</p>
      {c.id === 'cat-08' && <p>If someone is in danger right now, call 911.</p>}
      {c.tag === 'scam' && <Link className="btn" to="/emergency">This is happening now</Link>}
      <h2>Talk to a person</h2>
      {ids.map((id) => <RouteCard key={id} id={id} />)}
    </Page>
  )
}
