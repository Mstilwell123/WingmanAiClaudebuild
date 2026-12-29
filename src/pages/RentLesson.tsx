import { rentCosts, rentLessons, rentTotal } from '../data/rentlesson'

const usd = (n: number) => `$${n.toLocaleString('en-US')}`
/** The training on each renting page. It comes before the tips, the state rules and every outside link. */
export function RentLesson({ topic }: { topic: string }) {
  const l = rentLessons[topic]
  if (!l) return null
  const more = rentTotal('a') - rentTotal('b')
  return (
    <section aria-label="Renting lesson">
      <h2>{l.title}</h2>
      <p>{l.goal}</p>
      <div className="card"><h3>When the landlord says</h3><p className="say">"{l.they}"</p><p style={{ margin: 0 }}>{l.why}</p></div>
      <div className="next"><p style={{ marginBottom: 6 }}>Say this</p><p className="say">"{l.say}"</p><p style={{ margin: 0 }}>{l.means}</p></div>
      {topic === 'cat-49' && <>
        <h3 style={{ marginTop: 20 }}>The cheaper rent can cost more</h3>
        <p>An example with made-up numbers:</p>
        <table className="cost"><thead><tr><th scope="col">Each month</th><th scope="col">Home A</th><th scope="col">Home B</th></tr></thead>
          <tbody>{rentCosts.map((c) => <tr key={c.name}><th scope="row">{c.name}</th><td>{usd(c.a)}</td><td>{c.b ? usd(c.b) : 'Included'}</td></tr>)}
            <tr><th scope="row">Total</th><td>{usd(rentTotal('a'))}</td><td>{usd(rentTotal('b'))}</td></tr></tbody></table>
        <p>Home A has the lower rent. But it costs {usd(more)} more a month, or <strong>{usd(more * 12)} more a year</strong>.</p></>}
      <h2>Step by step</h2>
      {l.steps.map((s, n) => <div className="card" key={s.title}><h3>{n + 1}. {s.title}</h3><p style={{ margin: 0 }}>{s.text}</p></div>)}
      <h2>If they say this, you say that</h2>
      <ul className="talk">{l.replies.map((r) => <li className="card" key={r.they}><p>They say: "{r.they}"</p><p><strong>You say: "{r.you}"</strong></p></li>)}</ul>
      <h2>{l.check.title}</h2>
      <ul className="list">{l.check.items.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="say">{l.last}</p>
      <p className="source">This lesson is general tips that an expert has not reviewed yet. State rules, where we have them, are further down.</p>
    </section>
  )
}
