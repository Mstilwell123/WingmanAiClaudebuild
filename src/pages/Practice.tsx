import { drills, type Drill } from '../data/practice'

export const Drills = ({ items }: { items: Drill[] }) => <>
  <p>Decide first. Then tap to check.</p>
  {items.map((d) => <details className="card" key={d.q}><summary>{d.q}</summary><p>{d.a}</p></details>)}
</>
/** Two situations for a topic. Shows nothing when a topic has none. */
export const Practice = ({ topic }: { topic: string }) => drills[topic]
  ? <section aria-label="Practice"><h2>Practice: what would you do?</h2><Drills items={drills[topic]!} /><p className="saved">These are for practice. An expert has not reviewed them yet.</p></section>
  : null
