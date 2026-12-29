import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { categories, homeCards, searchCategories } from '../src/data/categories'
import { categoryById } from '../src/data/categories'
import { replacedByState, stateRules, states } from '../src/data/states'
import { rentCosts, rentLessons, rentTotal } from '../src/data/rentlesson'
import { carReplies, carSources, loanCost } from '../src/data/carlesson'
import { listenKind, listenWords } from '../src/data/listen'
import { topics, sources } from '../src/data/medical'
import { accidentSources, avoidThis, claimSteps, fieldLabels, insurerList, insurersAsk, pressure, sayThis, sceneSteps } from '../src/data/accident'
import { scamSources, scamTopics } from '../src/data/scams'
import { guides, guideSources } from '../src/data/guides'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { helpFor, nationalHelp, stateHelp } from '../src/data/help'
import { partnerLink, partnersFor } from '../src/data/partners'
import { drills } from '../src/data/practice'
import { hasIcon } from '../src/icons'
import { people } from '../src/data/listen'
import { stats } from '../src/data/learn'
import { Help } from '../src/pages/Help'
import { build } from '../scripts/content.mjs'
import { aarpIsOpen, routes } from '../src/data/routes'
import { ACCIDENT_LINE, MEDICAL_LINE } from '../src/data/copy'
import { looksSensitive } from '../src/lib/sensitive'
import { packetHtml } from '../src/lib/packet'

const src = (d = 'src'): string[] => readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? src(`${d}/${f.name}`) : [`${d}/${f.name}`]))
const code = src().map((f) => readFileSync(f, 'utf8')).join('\n')

describe('categories', () => {
  it('TF-8: 87 categories, and every one has finished content', () => {
    expect(categories).toHaveLength(87)
    expect(new Set(categories.map((c) => c.id)).size).toBe(87)
    const built = ['cat-01', 'cat-85', ...Object.keys(scamTopics), ...Object.keys(guides)]
    expect(built.sort()).toEqual(categories.map((c) => c.id).sort())
  })
  it('all 74 cases have one primary category, with prefixed IDs', () => {
    const all = categories.flatMap((c) => c.cases)
    expect(all).toHaveLength(74)
    expect(new Set(all).size).toBe(74)
    expect(all.every((c) => /^case-\d{3}$/.test(c))).toBe(true)
  })
  it('TF-1: every category is found first by its own name; six home cards', () => {
    for (const c of categories) expect(searchCategories(c.name)[0]?.id).toBe(c.id)
    expect(homeCards).toHaveLength(6)
    expect(homeCards.every((c) => c.rows.length <= 3)).toBe(true)
  })
  it.each([['medical', 'cat-01'], ['accident', 'cat-85'], ['IRS called', 'cat-19'], ['free living trust seminar', 'cat-15'], ['malware', 'cat-87'], ['free app virus', 'cat-87'], ['start a home-based business', 'cat-86'], ['how to start a business from home', 'cat-86']])('search "%s" finds %s first', (q, id) => {
    expect(searchCategories(q)[0]?.id).toBe(id)
  })
  it('TF-4 / CA-1: subtopics in order', () => {
    expect(topics.map((t) => t.title)).toEqual(['Doctor visit', 'Health insurance', 'Senior care'])
    expect(categories.find((c) => c.id === 'cat-85')!.subtopics).toHaveLength(4)
    expect(sceneSteps).toHaveLength(7)
  })
})
describe('content rules', () => {
  it('every scam item has a source, signs, steps and a person to call', () => {
    for (const t of Object.values(scamTopics)) {
      for (const i of [...t.signs, ...t.steps]) expect(scamSources[i.source]?.url).toMatch(/^https:/)
      expect(t.signs.length >= 3 && t.steps.length >= 3 && t.routes.includes('aarp')).toBe(true)
    }
    expect(Object.keys(scamTopics).sort()).toEqual(['cat-19', 'cat-20', 'cat-21', 'cat-22', 'cat-23', 'cat-24'])
  })
  it('79 guides are complete, sourced where they state a fact, and match content/', () => {
    expect(readFileSync('src/data/guides.json', 'utf8'), 'run npm run content').toBe(build())
    expect(Object.keys(guides)).toHaveLength(79)
    for (const [id, g] of Object.entries(guides)) {
      expect(g.intro && g.say, id).toBeTruthy()
      expect(g.do.length >= 3 && g.ask.length >= 2 && g.watch.length >= 2, id).toBe(true)
      expect(g.routes.length && g.routes.every((r) => r in routes), id).toBeTruthy()
      const all = [...g.do, ...g.ask, ...g.facts, ...g.watch]
      expect(new Set(all.map((x) => x.text)).size, id).toBe(all.length)
      for (const x of all) { expect(x.text, id).not.toMatch(/\s\|\s/); if (x.source) expect(guideSources[x.source]?.url, x.source).toMatch(/^https:/) }
      for (const f of g.facts) expect(f.source, f.text).toBeTruthy()
    }
  })
  it('scam topics lead to the scam helpline; the ones about safety lead to the right help', () => {
    for (const id of ['cat-25', 'cat-26', 'cat-27', 'cat-28', 'cat-29', 'cat-30', 'cat-31']) expect(guides[id]!.routes).toContain('aarp')
    expect(guides['cat-06']!.routes[0]).toBe('crisis')
    expect(guides['cat-08']!.routes[0]).toBe('eldercare')
    // Teach first. Legal aid is listed only where there are court papers, a hearing or immigration.
    expect(Object.keys(guides).filter((k) => guides[k]!.routes.includes('legal')).sort()).toEqual(['cat-50', 'cat-51', 'cat-62', 'cat-70', 'cat-71', 'cat-72'])
    for (const t of Object.values(scamTopics)) expect(t.routes).not.toContain('legal')
    expect(readFileSync('src/pages/Emergency.tsx', 'utf8')).not.toContain('id="legal"')
    expect(stats.length).toBeGreaterThan(2)
    const quotes = readFileSync('content/states.txt', 'utf8')
    for (const x of stats) expect(quotes, x.url).toContain(`${x.url} | stat`)
  })
  it('every coaching item has a source', () => {
    for (const t of topics) {
      for (const i of [...t.ask, ...t.bring, ...t.flags]) expect(sources[i.source]?.url).toMatch(/^https:/)
      expect(t.ask.length && t.bring.length && t.flags.length && t.routes.length).toBeTruthy()
    }
    for (const i of [...sayThis, ...avoidThis, ...insurerList, ...claimSteps]) expect(accidentSources[i.source]?.url).toMatch(/^https:/)
  })
  it('exact required lines', () => {
    expect(MEDICAL_LINE).toBe('WingmanAI helps you prepare. Your doctor makes the diagnosis.')
    expect(ACCIDENT_LINE).toBe('WingmanAI is a preparation guide, not a lawyer, insurer, or emergency dispatcher. Call 911 first if anyone is hurt.')
    expect(routes.aarp.tel).toBe('877-908-3360')
    expect(pressure.map((p) => p.reply)).toEqual([
      "I'm not estimating damage at the roadside; I'll have a shop look at it.",
      'I always exchange insurance info so everything is documented cleanly.',
      "Let's stick to exchanging license and insurance details. We don't need to argue fault here.",
    ])
  })
  it('CG-A8 / CA-6: nothing is sent, except a recording the person chose to turn into text', () => {
    expect(code).not.toMatch(/XMLHttpRequest|sendBeacon|WebSocket|\bexa\b|openai|anthropic/i)
    expect(src().filter((f) => f !== 'src/sw.template.js' && f !== 'src/lib/transcribe.ts').map((f) => readFileSync(f, 'utf8')).join('')).not.toMatch(/\bfetch\(/)
    expect(readFileSync('src/lib/transcribe.ts', 'utf8').match(/\bfetch\([^,)]*/g)).toEqual(["fetch('/api/transcribe'", "fetch('/api/transcribe'"])
    expect(src().filter((f) => /sendForText\(/.test(readFileSync(f, 'utf8')))).toEqual(['src/lib/transcribe.ts', 'src/pages/Typed.tsx'])
  })
})
describe('practice', () => {
  it('two situations each, on real topics, short, and never "call a lawyer"', () => {
    expect(Object.keys(drills).length).toBeGreaterThan(45)
    for (const [k, d] of Object.entries(drills)) {
      expect(categoryById(k) ?? topics.find((t) => t.slug === k), k).toBeTruthy()
      expect(d, k).toHaveLength(2)
      for (const x of d) { expect(x.a.length, x.q).toBeLessThan(230); expect(x.a, x.q).not.toMatch(/legal aid|(call|see|hire|get) (a|your) (lawyer|attorney)/i) }
    }
    for (const c of categories.filter((c) => /Scams$/.test(c.cluster))) expect(drills[c.id], c.name).toBeTruthy()
    for (const p of people) if (p.to.startsWith('/category/')) expect(drills[p.to.slice(10)], p.name).toBeTruthy()
    const all = Object.values(drills).flat().map((x) => x.q)
    expect(new Set(all).size).toBe(all.length)
  })
})
describe('links', () => {
  const exempt = ['cat-01', 'cat-80', 'cat-85']
  it('every topic links to an exact page, never a front page', () => {
    for (const c of categories) if (!exempt.includes(c.id)) expect(helpFor(c.id).length, c.id).toBe(1)
    for (const t of topics) expect(helpFor(t.slug).length, t.slug).toBe(1)
    const all = [nationalHelp, ...Object.values(stateHelp)].flatMap((m) => Object.values(m))
    for (const h of all) { const u = new URL(h.url); expect(u.protocol).toBe('https:'); expect(u.pathname.length, h.url).toBeGreaterThan(5) }
    expect(helpFor('cat-13', 'CA').map((h) => h.url)[0]).toContain('/wills-estates-probate/legal-documents')
    for (const [st, m] of Object.entries(stateHelp)) for (const k of Object.keys(m)) expect(categoryById(k) ?? topics.find((t) => t.slug === k), `${st} ${k}`).toBeTruthy()
  })
  const law = { id: 'law', name: 'Test Law', what: 'Wills and trusts.', topics: ['cat-13'], states: ['OR'] }
  const web = { id: 'web', name: 'Test Forms', what: 'Online forms.', topics: ['cat-13', 'cat-11'], states: 'all' as const, url: 'https://partner.example/x?aff=ID1' }
  const f = { url: 'https://funnel.example/go?a=1', ref: 'ID1' }
  it('partner links: only the right topic and state, and the ID goes with the tap', () => {
    expect(partnersFor('cat-13', 'OR', [law, web], f).map((p) => p.id)).toEqual(['law', 'web'])
    expect(partnersFor('cat-13', 'CA', [law, web], f).map((p) => p.id)).toEqual(['web'])
    expect(partnersFor('cat-13', undefined, [law, web], f).map((p) => p.id)).toEqual(['web'])
    expect(partnersFor('cat-13', 'OR', [law], { url: '', ref: '' })).toEqual([])
    expect(partnerLink(law, 'cat-13', 'OR', f)).toBe('https://funnel.example/go?a=1&ref=ID1&partner=law&topic=cat-13&state=OR&utm_source=wingmanai&utm_medium=referral')
    expect(partnerLink(web, 'cat-13', 'OR', f)).toBe(web.url)
  })
  it('a partner is always labelled as one', () => {
    const html = renderToStaticMarkup(createElement(Help, { topic: 'cat-11', routes: ['legal'], list: [web], f }))
    expect(html).toContain('Contact Test Forms'); expect(html).toContain('Partner link.'); expect(html).toContain('may be paid'); expect(html).toContain('rel="sponsored noopener"')
    expect(renderToStaticMarkup(createElement(Help, { topic: 'cat-11', routes: ['legal'], list: [], f }))).not.toContain('Partner link')
  })
})
describe('design', () => {
  it('every person on the home screen has a picture', () => { for (const p of people) expect(hasIcon(p.name), p.name).toBe(true) })
  const css = readFileSync('src/styles.css', 'utf8')
  it('TF-2: only palette colors', () => {
    const ok = ['#03143f', '#f6b21b', '#ffd257', '#fff0c7', '#ffffff', '#e1ebfc', '#0f1d3a', '#cfdcf2']
    expect([...new Set(css.match(/#[0-9a-f]{6}\b/gi))].sort()).toEqual([...ok].sort())
  })
  it('TF-7: nothing under 14 px', () => {
    for (const [, n, u] of css.matchAll(/font-size:([\d.]+)(rem|px)/g)) expect(Number(n) * (u === 'rem' ? 16 : 1)).toBeGreaterThanOrEqual(14)
  })
})
describe('helpers', () => {
  it('AARP hours in Eastern time', () => {
    expect(aarpIsOpen(new Date('2026-12-28T13:00:00Z'))).toBe(true) // Mon 8 a.m.
    expect(aarpIsOpen(new Date('2026-12-28T12:59:00Z'))).toBe(false)
    expect(aarpIsOpen(new Date('2026-12-29T01:00:00Z'))).toBe(false) // Mon 8 p.m.
    expect(aarpIsOpen(new Date('2026-12-27T17:00:00Z'))).toBe(false) // Sunday
    expect(aarpIsOpen(new Date('2026-07-06T12:00:00Z'))).toBe(true) // summer time
  })
  it('spots card and Social Security numbers, not phone numbers', () => {
    expect(looksSensitive('card 4111 1111 1111 1111')).toBe(true)
    expect(looksSensitive('ssn 123-45-6789')).toBe(true)
    expect(looksSensitive('call 877-908-3360 at 3:15, case 2026-123456')).toBe(false)
  })
  it('every accident source has a checked quote, and every insurer item has a field', () => {
    const quotes = readFileSync('content/accident.txt', 'utf8')
    for (const s of Object.values(accidentSources)) expect(quotes).toContain(s.url + ' | ')
    for (const k of insurersAsk) expect(fieldLabels[k]).toBeTruthy()
  })
  it('state rules: every source has a checked quote, and every replaced line exists', () => {
    const quotes = readFileSync('content/states.txt', 'utf8')
    for (const [code, topics] of Object.entries(stateRules)) for (const [topic, r] of Object.entries(topics)) {
      expect(states[code]).toBeTruthy()
      for (const s of r.sources) expect(quotes).toContain(s.url + ' | ')
      const lines = [...(guides[topic]?.facts ?? []), ...(guides[topic]?.watch ?? [])].map((x) => x.text)
      for (const l of replacedByState[topic] ?? []) expect(lines).toContain(l)
    }
    expect(Object.keys(states)).toHaveLength(51)
  })
  it('car lesson: the loan numbers are right, and every source has a checked quote', () => {
    expect([48, 72, 84].map((n) => loanCost(n))).toEqual([{ monthly: 732, interest: 5200 }, { monthly: 526, interest: 7900 }, { monthly: 468, interest: 9300 }])
    expect(carReplies.map((r) => r.you).join(' ')).toContain(`$${(20 * 12 * 6).toLocaleString('en-US')}`)
    const quotes = readFileSync('content/states.txt', 'utf8')
    for (const s of carSources) expect(quotes).toContain(s.url + ' | ')
  })
  it('renting: all five pages have a lesson and rules for both states, and the example adds up', () => {
    const ids = categories.filter((c) => c.cluster === 'Renting and Eviction' && c.id !== 'cat-54').map((c) => c.id) // Fair Housing has no lesson yet
    expect(Object.keys(rentLessons).sort()).toEqual([...ids].sort())
    for (const id of ids) { expect(stateRules.OR![id], id).toBeTruthy(); expect(stateRules.CA![id], id).toBeTruthy() }
    expect([rentTotal('a'), rentTotal('b')]).toEqual([1825, 1650])
    expect(rentCosts[0]!.a).toBeLessThan(rentCosts[0]!.b)
  })
  it('sound is only asked for by the camera and the listener, each with a notice', () => {
    expect(src().filter((f) => readFileSync(f, 'utf8').includes('getUserMedia')).sort()).toEqual(['src/lib/listen.ts', 'src/pages/Camera.tsx'])
    expect(listenWords.ask.button).toMatch(/said yes/)
    expect(listenWords.tell.rule).toMatch(/Never reach for your phone/)
    const kind = (id: string) => listenKind(categoryById(id)!)
    expect([kind('cat-71'), kind('cat-19'), kind('cat-26'), kind('cat-08'), kind('cat-37')]).toEqual(['tell', 'note', 'note', 'note', 'ask'])
    const cam = readFileSync('src/pages/Camera.tsx', 'utf8')
    for (const s of ['recordingNotice', 'recordingRule', 'Turn sound off', 'Start video without sound']) expect(cam).toContain(s)
  })
  it('packet escapes what people type', () => {
    const at = '2026-12-27T10:00:00Z'
    const html = packetHtml({ id: 'x', createdAt: at, updatedAt: at, details: { driverName: { value: '<script>alert(1)</script>', at } }, notes: [], log: [], home: {}, steps: [] }, [], {})
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
  })
})
