import { carLeave, carLoan, carPlan, carReplies, carSign, carSources, carTrap, carYears, loanCost } from '../data/carlesson'

const usd = (n: number) => `$${n.toLocaleString('en-US')}`
/** The training on the Buying a Car page. It comes before the tips, the state rules and every outside link. */
export function CarLesson() {
  const first = loanCost(carYears[0]! * 12), last = loanCost(carYears.at(-1)! * 12)
  let n = 0
  return (
    <section aria-label="Car buying lesson">
      <h2>Price first. Loan later.</h2>
      <p>Your goal is the best price for the car. Only after that do you talk about payments.</p>
      <div className="card"><h3>When the salesperson asks</h3><p className="say">"{carTrap.ask}"</p><p style={{ margin: 0 }}>{carTrap.why}</p></div>
      <div className="next"><p style={{ marginBottom: 6 }}>Say this instead</p><p className="say">"{carTrap.say}"</p><p style={{ margin: 0 }}>{carTrap.means}</p></div>
      <h3 style={{ marginTop: 20 }}>See the trick in numbers</h3>
      <p>The same {usd(carLoan.amount)} loan at {carLoan.rate}% interest:</p>
      <table className="cost"><thead><tr><th scope="col">Loan</th><th scope="col">Each month</th><th scope="col">Interest you pay</th></tr></thead>
        <tbody>{carYears.map((y) => { const c = loanCost(y * 12); return <tr key={y}><th scope="row">{y} years</th><td>{usd(c.monthly)}</td><td>{usd(c.interest)}</td></tr> })}</tbody></table>
      <p>The {carYears.at(-1)}-year payment looks {usd(first.monthly - last.monthly)} better each month. But you pay about <strong>{usd(last.interest - first.interest)} more</strong> for the same car.</p>
      {carPlan.map((p) => <div key={p.part}><h2>{p.part}</h2>
        {p.steps.map((s) => <div className="card" key={s.title}><h3>{++n}. {s.title}</h3><p style={{ margin: 0 }}>{s.text}</p></div>)}</div>)}
      <h2>If they say this, you say that</h2>
      <ul className="talk">{carReplies.map((r) => <li className="card" key={r.they}><p>They say: "{r.they}"</p><p><strong>You say: "{r.you}"</strong></p></li>)}</ul>
      <h2>Before you sign, check</h2>
      <ul className="list">{carSign.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="say">{carLeave}</p>
      <p className="source">The loan steps come from the federal Consumer Financial Protection Bureau: {carSources.map((s, k) => <span key={s.url}>{k > 0 && ' '}<a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></span>)}. What to say, and how to make dealers compete, are general tips that an expert has not reviewed yet.</p>
    </section>
  )
}
