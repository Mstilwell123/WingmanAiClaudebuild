import { useState } from 'react'
import { EXIT_LINE, GENERAL_LINE } from '../data/copy'
import { aarpIsOpen, routes } from '../data/routes'
import { Link } from '../lib/router'
import { CallButton, Page, RouteCard } from '../ui'
import { stats } from '../data/learn'
import { Learn } from './Learn'
import { ContactButton } from './Contact'

const back = { to: '/emergency', label: 'Scam help' }

export function Emergency({ branch }: { branch?: string }) {
  if (branch === 'danger') return ( // 911 only. No coaching after a danger answer.
    <Page title="If anyone is in danger, please call 911"><CallButton tel="911" className="btn big">Call 911</CallButton></Page>
  )
  if (branch === 'paid') return (
    <Page title="If you sent money or shared account details" back={back} line={GENERAL_LINE}>
      <p>This happens to careful people. Acting quickly gives you the best chance of getting help.</p>
      <section className="card"><h2>1. Call the company you paid with</h2>
        <ul className="list"><li><strong>Bank or card:</strong> call the number on the back of your card.</li><li><strong>Gift card:</strong> call the company on the card. Keep the card and receipt.</li>
          <li><strong>Payment app or wire:</strong> contact that company and ask them to reverse it.</li><li><strong>Crypto:</strong> contact the exchange or machine operator.</li></ul>
        <p>Say: "I paid a scammer. Please stop or reverse this payment."</p>
        <p className="source">Source: <a href="https://consumer.ftc.gov/node/76938" target="_blank" rel="noreferrer">FTC Consumer Advice</a></p></section>
      <h2>2. Report it</h2><RouteCard id="ftc" /><RouteCard id="ic3" /><RouteCard id="elderFraud" />
      <h2>3. Talk it through</h2><RouteCard id="aarp" />
      <p><strong>Watch for a second scam.</strong> Someone may offer to get your money back if you pay a fee first. Don't pay.</p>
      <p className="source">Source: <a href="https://consumer.ftc.gov/articles/refund-and-recovery-scams" target="_blank" rel="noreferrer">FTC: Refund and Recovery Scams</a></p>
    </Page>
  )
  if (branch === 'known') return (
    <Page title="Someone I know is part of this" back={back} line={GENERAL_LINE}>
      <p>You do not have to tell them you are getting help. You do not need proof to ask for it.</p>
      <CallButton tel="911" className="btn big">In danger now: call 911</CallButton>
      <h2>Adult Protective Services</h2><p>They look into harm or money problems caused by family, caregivers or others. The Eldercare Locator finds your local office.</p>
      <RouteCard id="eldercare" /><p>You can also call your local police non-emergency number.</p>
    </Page>
  )
  if (branch === 'home') return (
    <Page title="Locked out, shut off, or being mistreated" back={back} line={GENERAL_LINE}>
      <CallButton tel="911" className="btn big">In danger now: call 911</CallButton>
      <h2>Locked out of your home or utilities shut off</h2><p>Call your local police non-emergency number about a lockout. Call the utility using the number on an old bill.</p><Link className="btn second" to="/category/cat-51">See what a landlord can't do</Link><RouteCard id="local" />
      <h2>An older or disabled adult is being mistreated</h2><p>Ask for Adult Protective Services. For a nursing home or assisted living, ask for the ombudsman.</p><RouteCard id="eldercare" />
    </Page>
  )
  if (branch === 'learn') return <Learn />
  if (branch === 'deadline') return <Deadline />
  const open = aarpIsOpen(new Date())
  return (
    <Page title="Stop. Don't send anything more.">
      <section className="nums" aria-label="Scam numbers"><h2>People 60 and older, 2025</h2>
        <ul>{stats.map((s) => <li key={s.big}><strong>{s.big}</strong> {s.short}</li>)}</ul></section>
      <p style={{ marginBottom: 4 }}>Say this, then hang up:</p>
      <p className="say">"{EXIT_LINE}"</p>
      <div className="stack">
        <Link className="btn big" to="/emergency/paid">Sent money? Call your bank first</Link>
        <p style={{ margin: 0 }}>Use the number on the back of your card.</p>
        <CallButton tel={routes.aarp.tel} className="btn second">Talk it over with AARP: <span className="nowrap" style={{ marginLeft: 6 }}>{routes.aarp.tel}</span></CallButton>
        <p style={{ margin: 0 }}>{open ? 'Usually open now' : 'Usually closed now'}. {routes.aarp.hours}.</p>
        <ContactButton />
      </div>
      <Link className="btn second big" to="/emergency/learn">Learn how scams work</Link>
      <p className="source">You're not alone. The numbers above are from the <a href={stats[0]!.url} target="_blank" rel="noreferrer">{stats[0]!.name}</a>.</p>
      <h2>What else is happening?</h2>
      <div className="stack">
        <Link className="btn second" to="/emergency/danger">Someone is in danger</Link>
        <Link className="btn second" to="/emergency/paid">I sent money or shared account details</Link>
        <Link className="btn second" to="/emergency/known">Someone I know is part of this</Link>
        <Link className="btn second" to="/emergency/home">Locked out, shut off, or being mistreated</Link>
        <Link className="btn second" to="/emergency/deadline">I have a deadline in the next few days</Link>
      </div>
    </Page>
  )
}

function Deadline() {
  const [date, setDate] = useState('')
  const [ok, setOk] = useState(false)
  return (
    <Page title="A deadline is close" back={back} line={GENERAL_LINE}>
      <p>Find the date on the letter or notice itself, not from what a caller told you.</p>
      <label htmlFor="d">Deadline on the paper</label>
      <input id="d" type="date" value={date} onChange={(e) => { setDate(e.target.value); setOk(false) }} />
      {date && <p role="status" style={{ marginTop: 12 }}><strong>{ok ? 'Confirmed by you.' : 'Not confirmed yet.'}</strong> This date is not saved. Write it down.</p>}
      {date && !ok && <button className="btn second" onClick={() => setOk(true)}>I checked it against the paper</button>}
      <h2>What to do today</h2>
      <ol className="list">
        <li>Call the office that sent the paper. Find its number yourself. Ask what happens on that date, and what you must turn in.</li>
        <li>Ask how to get more time. Get the answer in writing, with a name.</li>
        <li>If it's from a court, call the court clerk. Ask for the form to answer and whether they have a self-help center.</li>
        <li>Send your answer even if it isn't perfect. Keep a copy and proof of the date.</li>
      </ol>
      <h2>What kind of paper is it?</h2>
      <div className="stack">
        <Link className="btn second" to="/category/cat-50">Eviction notice</Link>
        <Link className="btn second" to="/category/cat-62">Sued over a debt</Link>
        <Link className="btn second" to="/category/cat-70">Benefits cut off or denied</Link>
        <Link className="btn second" to="/category/cat-71">Ticket, fine or warrant</Link>
      </div>
    </Page>
  )
}
