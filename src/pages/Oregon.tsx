import { oregonNotices, oregonRights, oregonSources, OREGON_CHECKED } from '../data/oregon'
import { CallButton } from '../ui'

export function Oregon() {
  return (
    <section aria-label="In Oregon"><h2>In Oregon: get these three notices</h2>
      <p>For home work over $2,000, the contractor you hire must give you these by the time you sign. Ask for any that are missing before you sign.</p>
      {oregonNotices.map((n, k) => <div className="card" key={n.name}><h3>{k + 1}. {n.name}</h3><p style={{ margin: 0 }}>{n.text}</p></div>)}
      <a className="btn second" href={oregonSources[0]!.url} target="_blank" rel="noreferrer">Read all three notices</a>
      <h3 style={{ marginTop: 20 }}>Your rights in Oregon</h3>
      <ul className="list">{oregonRights.map((x) => <li key={x}>{x}</li>)}</ul>
      <p>Check a license or ask a question: Construction Contractors Board.</p>
      <CallButton tel="503-378-4621">Call 503-378-4621</CallButton>
      <p className="source" style={{ marginTop: 12 }}>Checked {OREGON_CHECKED}. Source: {oregonSources.map((s, n) => <span key={s.url}>{n > 0 && ' '}<a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></span>)}</p>
      <p><strong>Not in Oregon?</strong> Ask your state's contractor board which notices you should get.</p>
    </section>
  )
}
