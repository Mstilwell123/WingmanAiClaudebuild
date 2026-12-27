import { useEffect, useRef, useState, type ReactNode } from 'react'
import { categoryById, categoryHref, routesFor, searchCategories, type Category } from '../data/categories'
import { GENERAL_LINE, MEDICAL_LINE } from '../data/copy'
import { topics } from '../data/medical'
import { routes, type Route } from '../data/routes'
import { scamTopics } from '../data/scams'
import { isCrisis, isDanger, suggest } from '../lib/guide'
import { go, Link } from '../lib/router'
import { looksSensitive } from '../lib/sensitive'
import { Page, RouteCard } from '../ui'

type Step = 'danger' | 'pressure' | 'who' | 'what' | 'pick' | 'recap' | 'crisis'
type Who = 'me' | 'parent' | 'other'
const order: Step[] = ['danger', 'pressure', 'who', 'what', 'pick', 'recap']

/** What to do first, taken only from the reviewed topic content. */
function firstSteps(c: Category): string[] {
  const s = scamTopics[c.id]
  if (s) return s.steps.map((x) => x.text).slice(0, 3)
  if (c.id === 'cat-01') return topics[0]!.ask.map((x) => `Ask: ${x.text}`).slice(0, 3)
  if (c.id === 'cat-85') return ['Check that no one is hurt. Call 911 if anyone is.', 'Get safely away from traffic.', 'Then open Car Accident to record the scene and details.']
  return []
}
export function recapText(c: Category): string {
  const steps = firstSteps(c)
  const r: Route[] = routesFor(c).map((id) => routes[id])
  return [`Topic: ${c.name}`, ...(steps.length ? ['', 'First steps:', ...steps.map((s, n) => `${n + 1}. ${s}`)] : []), '', 'Who can help:',
    ...r.map((x) => `- ${x.name}${x.tel ? `: ${x.tel}` : ''}${x.url ? ` ${x.url}` : ''}`), '', c.id === 'cat-01' ? MEDICAL_LINE : GENERAL_LINE].join('\n')
}

/** Nothing typed here is saved or sent. */
export function Check() {
  const [step, setStep] = useState<Step>('danger')
  const [who, setWho] = useState<Who>('me')
  const [text, setText] = useState('')
  const [err, setErr] = useState('')
  const [found, setFound] = useState<Category[]>([])
  const [picked, setPicked] = useState<Category>()
  const [copied, setCopied] = useState('')
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    scrollTo(0, 0)
    document.querySelector('h1')?.focus()
  }, [step])
  const back = () => { setCopied(''); setStep(step === 'crisis' ? 'what' : step === 'recap' && !found.length ? 'what' : order[Math.max(0, order.indexOf(step) - 1)]!) }
  const shell = (title: string, body: ReactNode, line = GENERAL_LINE) => (
    <Page title={title} line={line} back={step === 'danger' ? { to: '/', label: 'All topics' } : undefined}>
      {body}
      {step !== 'danger' && <p style={{ marginTop: 20 }}><button className="btn second" onClick={back}>Back</button></p>}
    </Page>
  )
  const big = (label: string, onClick: () => void, main = false) => <button className={main ? 'btn big' : 'btn second big'} onClick={onClick}>{label}</button>

  if (step === 'danger') return shell('Is anyone in danger or badly hurt right now?', <div className="stack">
    {big("Yes, or I'm not sure", () => go('/emergency/danger'), true)}{big('Someone is thinking about suicide', () => setStep('crisis'))}{big('No', () => setStep('pressure'))}</div>)
  if (step === 'crisis') return shell('You can talk to someone now', <><RouteCard id="crisis" note="If there is immediate danger, call 911." /></>)
  if (step === 'pressure') return shell('Is someone pushing you to pay, share a number or decide right now?', <div className="stack">
    {big('Yes', () => go('/emergency'), true)}{big('No', () => setStep('who'))}</div>)
  if (step === 'who') return shell('Who is this about?', <div className="stack">
    {([['me', 'Me'], ['parent', 'My parent or an older relative'], ['other', 'Someone else']] as const).map(([w, l]) => <div key={w}>{big(l, () => { setWho(w); setStep('what') })}</div>)}</div>)
  if (step === 'what') return shell('What happened?', <form onSubmit={(e) => {
    e.preventDefault()
    if (!text.trim()) return setErr('Write a few words first.')
    if (looksSensitive(text)) { setText(''); return setErr('That looked like a card or Social Security number, so we cleared it. Please describe it without the number.') }
    setErr('')
    if (isCrisis(text)) return setStep('crisis')
    if (isDanger(text)) return go('/emergency/danger')
    const s = suggest(text)
    setFound(s.length ? s : searchCategories(text).slice(0, 3))
    setStep('pick')
  }}>
    <label htmlFor="w">A sentence or two is enough</label>
    <textarea id="w" value={text} onChange={(e) => { setText(e.target.value); setErr('') }} aria-describedby="w-h" />
    <p id="w-h" className="saved">Not saved and not sent anywhere. Leave out account and ID numbers.</p>
    <p role="alert">{err}</p><button className="btn">Next</button></form>)
  if (step === 'pick') return found.length ? shell('Which is closest?', <div className="stack">
    {found.map((c) => <button key={c.id} className="btn second big" onClick={() => { setPicked(c); setStep('recap') }}>{c.name}{!c.live && ' (coming soon)'}</button>)}
    {big('None of these', () => { setFound([]) })}</div>)
    : shell("We can't match that yet", <><p>We won't guess. These people can point you the right way.</p><RouteCard id="local" /><RouteCard id="legal" /><RouteCard id="aarp" />
      <Link className="btn second" to="/">Look through all topics</Link></>)
  const c = picked ?? categoryById('cat-32')!
  const steps = firstSteps(c)
  return shell(c.live ? `Your next steps: ${c.name}` : c.name, <>
    {who !== 'me' && <p><strong>Start by asking what they want.</strong> {who === 'parent' ? 'Your parent or relative' : 'The person this is about'} decides. You are there to help.</p>}
    {steps.length ? <ol className="list">{steps.map((s) => <li key={s}>{s}</li>)}</ol> : <p>We have not finished this topic, so we won't guess. Here is who can help now.</p>}
    {c.live && <Link className="btn" to={categoryHref(c)}>Open {c.name}</Link>}
    {(c.tag === 'scam') && <p style={{ marginTop: 12 }}><Link className="btn second" to="/emergency/known">Someone I know is part of this</Link></p>}
    <h2>Talk to a person</h2>{routesFor(c).map((id) => <RouteCard key={id} id={id} />)}
    <button className="btn second" onClick={async () => { try { await navigator.clipboard.writeText(recapText(c)); setCopied('Copied. You can paste it into a message or note.') } catch { setCopied('Copying is blocked in this browser. Take a screenshot instead.') } }}>Copy these steps</button>
    <p role="status" className="saved">{copied}</p>
    <button className="btn second" onClick={() => { setText(''); setFound([]); setPicked(undefined); setCopied(''); setStep('danger') }}>Start over</button>
  </>, c.id === 'cat-01' ? MEDICAL_LINE : GENERAL_LINE)
}
