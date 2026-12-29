import { Component, type ReactNode } from 'react'
import { categoryById } from './data/categories'
import { Link, usePageChange, usePath } from './lib/router'
import { Icon } from './icons'
import logo from './logo.webp'
import { CallButton, Page } from './ui'
import { CategoryPage, Home } from './pages/Home'
import { Check } from './pages/Check'
import { Emergency } from './pages/Emergency'
import { Medical } from './pages/Medical'
import { ListenPage, ListenStrip } from './pages/Listen'
import { Accident } from './pages/Accident'
import { Terms } from './pages/Terms'
import { FirstState, Settings } from './pages/State'
import { states } from './data/states'
import { useAsked, useStateCode } from './lib/state'

function resolve(path: string, asked: boolean): { topic: string; page: ReactNode; bar: 'scam' | 'accident' | 'none' } {
  const [a, b, c] = path.split('/').filter(Boolean)
  if (!a) return { topic: 'WingmanAI', page: asked ? <Home /> : <FirstState />, bar: 'scam' }
  if (a === 'emergency') return { topic: 'Scam Help', page: <Emergency branch={b} />, bar: 'none' }
  if (a === 'check') return { topic: 'Quick Check', page: <Check />, bar: 'scam' }
  if (a === 'medical') return { topic: 'Medical', page: <Medical slug={b} />, bar: 'scam' }
  if (a === 'accident') return { topic: 'Car Accident', page: <Accident id={b} part={c} />, bar: b === 'unsafe' ? 'none' : 'accident' }
  if (a === 'settings') return { topic: 'Settings', page: <Settings />, bar: 'scam' }
  if (a === 'terms') return { topic: 'Terms', page: <Terms />, bar: 'scam' }
  if (a === 'listen') return { topic: 'Listen', page: <ListenPage who={b} />, bar: 'scam' }
  const cat = a === 'category' && b ? categoryById(b) : undefined
  if (cat) return { topic: cat.name, page: <CategoryPage c={cat} />, bar: 'scam' }
  return { topic: 'WingmanAI', page: <Page title="We can't find that page"><p>The link may be old. Nothing is wrong with your phone.</p><Link className="btn" to="/">Go to the home page</Link></Page>, bar: 'scam' }
}

class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main><h1>Something went wrong</h1><p>If anyone is in danger, call 911. For help with a scam, call AARP.</p>
        <div className="row"><CallButton tel="911">Call 911</CallButton><CallButton tel="877-908-3360" className="btn second">Call 877-908-3360</CallButton>
          <a className="btn second" href="/">Start again</a></div></main>
    )
  }
}

export function App() {
  const path = usePath()
  const asked = useAsked(), code = useStateCode()
  const { topic, page, bar } = resolve(path, asked)
  usePageChange(path)
  return (
    <>
      <header><div>{topic === 'WingmanAI' ? <><img className="logo" src={logo} alt="" width="372" height="252" /><span className="topic name">Wingman<small>AI</small></span></> : <span className="topic">{topic}</span>}<div className="tools"><Link to="/settings" aria-label={code ? `State: ${states[code]}. Change` : 'State: not set. Choose'}>State{code && `: ${code}`}</Link>{bar !== 'scam' && <Link to="/">Home</Link>}</div></div></header>
      {topic === 'WingmanAI' && <p className="motto">Personal coach for <strong>big decisions</strong></p>}
      <ListenStrip />
      <p className="preview">Preview for testing. Content is awaiting legal review.</p>
      <Guard key={path}>{page}</Guard>
      {bar === 'scam' && (
        <nav className="bar tabbar" aria-label="Main"><div>
          <Link to="/" aria-current={path === '/' ? 'page' : undefined}><span><Icon name="home" /></span>Home</Link>
          <Link to="/listen" aria-current={path === '/listen' ? 'page' : undefined}><span><Icon name="list" /></span>Recordings</Link>
          <Link className="alarm" to="/emergency"><span><Icon name="alert" /></span>Scam help</Link>
        </div></nav>
      )}
      {bar === 'accident' && (
        <nav className="bar" aria-label="Urgent help"><div>
          <Link className="btn" to="/accident/unsafe">I feel unsafe</Link>
          <Link className="btn second mini" to="/emergency">Scam help</Link>
        </div></nav>
      )}
    </>
  )
}
