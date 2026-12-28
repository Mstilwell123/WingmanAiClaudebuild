import raw from './categories.json'
import type { RouteId } from './routes'
import { guides } from './guides'
import { scamTopics } from './scams'
import { topics } from './medical'

export type Tag = 'legal' | 'scam' | 'urgent' | 'standard'
export interface Category {
  id: string // "cat-85": never a bare number, so it can't be confused with "case-085"
  name: string
  cluster: string
  subtopics: string[]
  tag: Tag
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
  'cat-02': 'medicine pills drugs pharmacist generic',
  'cat-03': 'hospital bill ambulance er charge',
  'cat-05': 'dentist teeth glasses implants crown',
  'cat-08': 'stealing from mom dad neglect hurt',
  'cat-14': 'executor estate died death',
  'cat-17': 'cremation casket burial',
  'cat-26': 'dating online boyfriend girlfriend',
  'cat-27': 'bitcoin coinbase stocks broker',
  'cat-29': 'stolen ssn credit freeze hacked',
  'cat-41': 'furnace ac air conditioner hvac heat pump',
  'cat-47': 'house tax assessment county',
  'cat-51': 'locked out changed locks',
  'cat-55': 'mechanic brakes transmission oil change',
  'cat-57': 'dealer used car lemon',
  'cat-59': 'repo repossessed car payment',
  'cat-62': 'sued served summons',
  'cat-68': 'paycheck wages fired laid off overtime',
  'cat-70': 'food stamps snap ebt medicaid unemployment denied',
  'cat-71': 'ticket warrant pulled over police stop traffic stop cop search my car',
  'cat-72': 'visa green card notario',
  'cat-73': 'cancel free trial gym',
  'cat-77': 'flight airline hotel refund',
  'cat-79': 'dog cat puppy kitten sick',
  'cat-82': 'hacked login locked account',
  'cat-84': 'camera doorbell alexa thermostat',
  'cat-87': 'malware virus spyware free app download infected phone slow popup cleaner',
  'cat-86': 'start small business home business work from home side hustle self employed llc license etsy bake sell',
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
    .sort((a, b) => b.matched - a.matched || b.score - a.score || a.order - b.order)
    .map((x) => x.c)
}

export interface HomeCard { title: string; rows: string[]; href: string }
const card = (id: string, title?: string, href?: string): HomeCard => {
  const c = categoryById(id)!
  return { title: title ?? c.name, rows: c.subtopics.slice(0, 3), href: href ?? `/category/${id}` }
}
export const homeCards: HomeCard[] = [
  card('cat-01', undefined, '/medical'),
  { title: 'Scam Help', rows: ['A scam is happening now', 'I already sent money', 'Someone I know is involved'], href: '/emergency' },
  card('cat-85', 'Car Accident', '/accident'),
  card('cat-13'),
  card('cat-50', 'Renting and Eviction'),
  card('cat-37', 'Home Repairs'),
]
export const categoryHref = (c: Category) =>
  c.id === 'cat-01' ? '/medical' : c.id === 'cat-85' ? '/accident' : `/category/${c.id}`

/** Who a person can talk to about this topic. */
export function routesFor(c: Category): RouteId[] {
  if (scamTopics[c.id]) return scamTopics[c.id]!.routes
  if (c.id === 'cat-01') return [...new Set(topics.flatMap((t) => t.routes))]
  return guides[c.id]?.routes ?? ['local']
}
