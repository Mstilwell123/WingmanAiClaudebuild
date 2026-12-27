import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { categories, homeCards, searchCategories } from '../src/data/categories'
import { topics, sources } from '../src/data/medical'
import { accidentSources, avoidThis, pressure, sayThis, sceneSteps } from '../src/data/accident'
import { scamSources, scamTopics } from '../src/data/scams'
import { aarpIsOpen, routes } from '../src/data/routes'
import { ACCIDENT_LINE, MEDICAL_LINE } from '../src/data/copy'
import { looksSensitive } from '../src/lib/sensitive'
import { packetHtml } from '../src/lib/packet'

const src = (d = 'src'): string[] => readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? src(`${d}/${f.name}`) : [`${d}/${f.name}`]))
const code = src().map((f) => readFileSync(f, 'utf8')).join('\n')

describe('categories', () => {
  it('TF-8: 85 categories; Medical, Car Accident and six phone scams live', () => {
    expect(categories).toHaveLength(85)
    expect(new Set(categories.map((c) => c.id)).size).toBe(85)
    expect(categories.filter((c) => c.live).map((c) => c.id)).toEqual(['cat-01', 'cat-19', 'cat-20', 'cat-21', 'cat-22', 'cat-23', 'cat-24', 'cat-85'])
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
  it.each([['medical', 'cat-01'], ['accident', 'cat-85'], ['IRS called', 'cat-19'], ['free living trust seminar', 'cat-15']])('search "%s" finds %s first', (q, id) => {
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
    expect(Object.keys(scamTopics).sort()).toEqual(categories.filter((c) => c.live && c.tag === 'scam').map((c) => c.id))
  })
  it('every coaching item has a source', () => {
    for (const t of topics) {
      for (const i of [...t.ask, ...t.bring, ...t.flags]) expect(sources[i.source]?.url).toMatch(/^https:/)
      expect(t.ask.length && t.bring.length && t.flags.length && t.routes.length).toBeTruthy()
    }
    for (const i of [...sayThis, ...avoidThis]) expect(accidentSources[i.source]?.url).toMatch(/^https:/)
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
  it('CG-A8 / CA-6: the app has no upload, no AI, no microphone', () => {
    expect(code).not.toMatch(/XMLHttpRequest|sendBeacon|WebSocket|\bexa\b|openai|anthropic|audio:\s*true/i)
    expect(src().filter((f) => f !== 'src/sw.template.js').map((f) => readFileSync(f, 'utf8')).join('')).not.toMatch(/\bfetch\(/)
  })
})
describe('design', () => {
  const css = readFileSync('src/styles.css', 'utf8')
  it('TF-2: only palette colors', () => {
    const ok = ['#3b6fd4', '#8cc4fb', '#ffffff', '#f6f9fe', '#26324a', '#dbe6f5']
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
  it('packet escapes what people type', () => {
    const at = '2026-12-27T10:00:00Z'
    const html = packetHtml({ id: 'x', createdAt: at, updatedAt: at, details: { driverName: { value: '<script>alert(1)</script>', at } }, notes: [], log: [], home: {}, steps: [] }, [], {})
    expect(html).not.toContain('<script>')
    expect(html).toContain('&lt;script&gt;')
  })
})
