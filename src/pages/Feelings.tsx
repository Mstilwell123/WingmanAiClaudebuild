import { useState } from 'react'
import type { FeelCheck } from '../data/feelings'

export function Feelings({ checks }: { checks: FeelCheck[] }) {
  return <section aria-label="How do you feel?"><h2>How do you feel?</h2>
    <p>Ask yourself twice, with every contractor you meet. Nothing you tap is saved.</p>
    {checks.map((c) => <Check key={c.title} c={c} />)}</section>
}
function Check({ c }: { c: FeelCheck }) {
  const [n, setN] = useState(-1)
  const f = c.feelings[n]
  return (
    <div className="card" role="group" aria-label={c.title}>
      <h3>{c.title}</h3>
      <div className="feel">{c.feelings.map((x, k) => <button key={x.feel} className={k === n ? 'btn' : 'btn second'} aria-pressed={k === n} onClick={() => setN(k === n ? -1 : k)}>{x.feel}</button>)}</div>
      <div role="status">{f && <><p>{f.text}</p>{f.say && <><p>You can say:</p><p className="say">"{f.say}"</p></>}</>}</div>
    </div>
  )
}
