import raw from './categories.json'
import type { RouteId } from './routes'
import { scamTopics } from './scams'
import { topics } from './medical'

export type Tag = 'legal' | 'scam' | 'urgent' | 'standard'
export interface Category {
  id: string // "cat-85": never a bare number, so it can't be confused with "case-085"
  name: string
  cluster: string
  subtopics: string[]
  tag: Tag
  live: boolean
  cases: string[]
}
export const categories = raw as Category[]
export const categoryById = (id: string) => categories.find((c) => c.id === id)

/** Everyday words people type that don't appear in the category names. */
const synonyms: Record<string, string> = {
  'cat-01': 'doctor hospital health sick appointment',
  'cat-06': 'depression anxiety suicide crisis therapy',
  'cat-19': 'irs called taxes owe',
  'cat-22': 'grandson granddaughter jail bail',
  'cat-23': 'computer virus popup microsoft',
  'cat-15': 'living trust seminar free dinner',
  'cat-50': 'landlord kicked out evicted',
  'cat-85': 'crash collision wreck fender bender hit my car',
}
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)

export function searchCategories(query: string): Category[] {
  const terms = words(query)
  if (!terms.length) return []
  return categories
    .map((c, order) => {
      const name = words(c.name)
      const rest = words([...c.subtopics, c.cluster, synonyms[c.id] ?? ''].join(' '))
      let score = 0
      let matched = 0
      for (const t of terms) {
        const n = name.some((w) => w.startsWith(t))
        const r = rest.some((w) => w.startsWith(t))
        if (n || r) matched++
        score += n ? 3 : r ? 1 : 0
      }
      if (name.join(' ') === terms.join(' ')) score += 10
      return { c, order, score, matched }
    })
    .filter((x) => x.matched >= Math.ceil(terms.length / 2))
    .sort((a, b) => b.matched - a.matched || b.score - a.score || Number(b.c.live) - Number(a.c.live) || a.order - b.order)
    .map((x) => x.c)
}

export interface HomeCard { title: string; rows: string[]; href: string; live: boolean }
const card = (id: string, title?: string, href?: string): HomeCard => {
  const c = categoryById(id)!
  return { title: title ?? c.name, rows: c.subtopics.slice(0, 3), href: href ?? `/category/${id}`, live: c.live }
}
export const homeCards: HomeCard[] = [
  card('cat-01', undefined, '/medical'),
  { title: 'Scam Help', rows: ['A scam is happening now', 'I already sent money', 'Someone I know is involved'], href: '/emergency', live: true },
  card('cat-85', 'Car Accident', '/accident'),
  card('cat-13'),
  card('cat-50', 'Renting and Eviction'),
  card('cat-37', 'Home Repairs'),
]
export const categoryHref = (c: Category) =>
  c.id === 'cat-01' ? '/medical' : c.id === 'cat-85' ? '/accident' : `/category/${c.id}`

/** Who a person can talk to about this topic, whether or not the topic is finished. */
export function routesFor(c: Category): RouteId[] {
  if (scamTopics[c.id]) return scamTopics[c.id]!.routes
  if (c.id === 'cat-01') return [...new Set(topics.flatMap((t) => t.routes))]
  if (c.id === 'cat-06') return ['crisis', 'local']
  if (c.id === 'cat-08') return ['eldercare']
  if (c.tag === 'scam') return ['aarp', 'ftc']
  return c.tag === 'legal' ? ['legal', 'local'] : ['local']
}
