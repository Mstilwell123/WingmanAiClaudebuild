/** Partner referrals for any topic, such as a law office or an online service. Two kinds of link:
 *  - Funnel: leave out `url`. The tap opens the funnel with the ID, partner, topic and state.
 *  - The partner's own tracking link: set `url`. It opens as given, and nothing is added to it.
 *  Nothing shows until a partner is added here (and, for the first kind, the funnel is filled in). The app itself counts nothing.
 *  Before adding a partner, a lawyer should check the referral terms. Fee rules for lawyers, home loans,
 *  insurance and health care are strict, and differ by state. */
export interface Partner { id: string; name: string; what: string; topics: string[]; states: 'all' | string[]; url?: string }
export interface Funnel { url: string; ref: string }
export const funnel: Funnel = { url: '', ref: '' }
export const partners: Partner[] = []

export const partnersFor = (topic: string, code: string | undefined, list = partners, f = funnel): Partner[] =>
  list.filter((p) => p.topics.includes(topic) && (p.states === 'all' || (!!code && p.states.includes(code))) && (p.url || (f.url && f.ref)))

export function partnerLink(p: Partner, topic: string, code: string | undefined, f = funnel): string {
  if (p.url) return p.url
  const u = new URL(f.url)
  for (const [k, v] of Object.entries({ ref: f.ref, partner: p.id, topic, state: code ?? '', utm_source: 'wingmanai', utm_medium: 'referral' })) if (v) u.searchParams.set(k, v)
  return u.href
}
