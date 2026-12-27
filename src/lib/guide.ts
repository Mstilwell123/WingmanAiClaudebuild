import { categories, type Category } from '../data/categories'

/** Phones type curly apostrophes, so "can’t" and "can't" must match alike. */
const plain = (t: string) => t.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ')

/** Plain matching rules, no AI. The person always picks the topic; this only orders the choices. */
export const isCrisis = (t: string) =>
  /\b(suicid\w*|(kill|harm)(ing)? (myself|himself|herself|themselves|themself)|(want|wants|going|thinking|keep|keeps|urge)\b.{0,20}\bhurt(ing)? (myself|himself|herself|themselves)|self.?harm|(want|wants|wanted) to die|end(ing)? (my|his|her|their) (own )?life|better off dead|(not|don'?t|doesn'?t|didn'?t) (want|wanna) (to )?(live|be alive|be here anymore))\b/i.test(plain(t))
export const isDanger = (t: string) =>
  /\b(can'?t breathe|cannot breathe|chest pain|unconscious|not breathing|overdos\w*|bleeding (badly|a lot|heavily)|(has|have|got) a (gun|knife|weapon)|hit(ting)? (me|him|her|mom|dad)|threaten\w* to (hurt|kill)|being attacked|having a (stroke|heart attack)|on fire)\b/i.test(plain(t))

/** [pattern, category, strength]. Order inside a strength follows harm. */
const rules: [RegExp, string, number][] = [
  [/\b(irs|internal revenue)\b/, 'cat-19', 5], [/\b(owe|back|unpaid) .{0,12}tax(es)?\b/, 'cat-19', 3],
  [/\b(electric|power|gas|water|utility|lights?)\b.{0,40}\b(shut|cut|turn|disconnect)\w*( \w+){0,2} ?(off|ed)?\b|\b(shut|cut|turn)\w* off (my|our|the|her|his) (electric\w*|power|gas|water|lights?|service)\b/, 'cat-20', 4],
  [/\bmedicare\b.{0,50}\b(card|number|call\w*|test|swab|brace)\b|\b(call\w*|phone\w*)\b.{0,40}\bmedicare\b/, 'cat-21', 5], [/\b(genetic|dna) test/, 'cat-21', 4],
  [/\b(grand(son|daughter|kid|child|ma|pa)|nephew|niece|son|daughter)\b.{0,60}\b(jail|bail|arrest\w*|accident|wreck|hospital|money|lawyer|trouble|kidnap\w*)\b/, 'cat-22', 5], [/\bbail\b/, 'cat-22', 3],
  [/\b(microsoft|apple|geek squad|norton|mcafee)\b/, 'cat-23', 4], [/\b(pop.?up|virus|remote access|hacked)\b/, 'cat-23', 4], [/\bcomputer\b/, 'cat-23', 2],
  [/\b(won(?!')|winner|winning|prize|sweepstakes|lottery|publishers clearing)\b/, 'cat-24', 5],
  [/\b(car|auto|truck|vehicle)\b.{0,20}\b(accident|crash\w*|wreck\w*|collision)\b|\b(rear.?ended|fender bender|hit my (car|truck)|car accident|side.?swiped)\b/, 'cat-85', 6],
  [/\b(seminar|free (dinner|lunch|meal))\b/, 'cat-15', 4], [/\b(living trust|a will|estate plan\w*)\b/, 'cat-13', 3],
  [/\b(evict\w*|pay.or.quit|30.?day notice)\b/, 'cat-50', 6], [/\b(locked (me|us|him|her) out|changed the locks)\b/, 'cat-51', 6], [/\b(security )?deposit\b.{0,40}\b(landlord|apartment|back)\b|\blandlord\b.{0,40}\bdeposit\b/, 'cat-52', 5], [/\blandlord\b/, 'cat-49', 2],
  [/\b(hospital|medical|doctor'?s?|ambulance|er) (bill|charge)s?\b/, 'cat-03', 6],
  [/\b(doctor|appointment|surgery|diagnos\w*|specialist|test results?)\b/, 'cat-01', 4], [/\b(health )?insur\w+\b.{0,40}\b(den\w+|refus\w+|won'?t (pay|cover))\b.{0,40}\b(surgery|treatment|medicine|mri|care|claim)\b/, 'cat-01', 4],
  [/\b(assisted living|memory care)\b/, 'cat-09', 5], [/\bnursing home\b/, 'cat-07', 5], [/\b(prescription|pharmacy)\b/, 'cat-02', 4],
  [/\b(roof\w*|siding)\b/, 'cat-40', 4], [/\b(contractor|handyman|remodel\w*)\b/, 'cat-37', 4], [/\bsolar\b/, 'cat-42', 5], [/\b(debt collector|collections?|collection agency)\b/, 'cat-61', 5], [/\b(sued|lawsuit|summons)\b/, 'cat-62', 4],
  [/\b(crypto\w*|bitcoin)\b/, 'cat-27', 4], [/\b(met online|dating|online (boyfriend|girlfriend))\b/, 'cat-26', 5], [/\b(suspicious|strange|weird) (text|email)\b|\b(text|email)\b.{0,30}\b(link|package|delivery)\b/, 'cat-25', 5],
  [/\bsocial security\b/, 'cat-69', 3], [/\btimeshare\b/, 'cat-74', 6], [/\b(repossess\w*|repo man)\b/, 'cat-59', 6], [/\bannuit\w+\b/, 'cat-33', 5], [/\breverse mortgage\b/, 'cat-35', 6], [/\b(mechanic|car repair|repair shop)\b/, 'cat-55', 5], [/\bidentity\b/, 'cat-29', 4],
]
const harm: Record<Category['tag'], number> = { urgent: 3, scam: 2, legal: 1, standard: 0 }

export function suggest(text: string): Category[] {
  const t = plain(text)
  const score = new Map<string, number>()
  for (const [re, id, n] of rules) if (re.test(t)) score.set(id, (score.get(id) ?? 0) + n)
  return categories
    .filter((c) => score.has(c.id))
    .sort((a, b) => score.get(b.id)! - score.get(a.id)! || harm[b.tag] - harm[a.tag])
    .slice(0, 3)
}
