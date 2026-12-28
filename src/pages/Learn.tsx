import { GENERAL_LINE } from '../data/copy'
import { practice, stats, tricks } from '../data/learn'
import { Link } from '../lib/router'
import { Page } from '../ui'

/** The scam lesson: the numbers, how the trick works, then practice. */
export const Learn = () => (
  <Page title="Learn how scams work" back={{ to: '/emergency', label: 'Scam help' }} line={GENERAL_LINE}>
    <p>Scammers do this all day. A few minutes of practice makes you much harder to fool.</p>
    <h2>The numbers</h2>
    <div className="stack">{stats.map((s) => <section className="card" key={s.text}><p className="stat">{s.big}</p><p>{s.text}</p></section>)}</div>
    <p className="source">Source: <a href={stats[0]!.url} target="_blank" rel="noreferrer">{stats[0]!.name}</a></p>
    <p>These are only the crimes people reported. If it happened to you, you're not alone, and it isn't because you're foolish.</p>
    <h2>The four moves in almost every scam</h2>
    {tricks.map((t, n) => <section className="card" key={t.name}><h3>{n + 1}. {t.name}</h3><p>{t.text}</p></section>)}
    <h2>Practice: what would you do?</h2>
    <p>Decide first. Then tap to check.</p>
    {practice.map((p) => <details className="card" key={p.q}><summary>{p.q}</summary><p>{p.a}</p></details>)}
    <h2>Keep learning</h2>
    <div className="stack">
      <Link className="btn second" to="/category/cat-87">Free downloads and malware</Link>
      <Link className="btn second" to="/category/cat-23">Tech support scams</Link>
      <Link className="btn second" to="/category/cat-31">Habits that keep you safe</Link>
    </div>
    <p className="saved">The four moves and the practice answers are general teaching that an expert has not reviewed yet.</p>
  </Page>
)
