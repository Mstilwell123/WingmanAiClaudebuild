/** True when free text appears to hold a payment card or Social Security number. */
export function looksSensitive(text: string): boolean {
  if (/(?<!\d)\d{3}-\d{2}-\d{4}(?!\d)/.test(text)) return true
  for (const m of text.match(/(?<!\d)\d(?:[ -]?\d){12,18}(?!\d)/g) ?? []) {
    const d = m.replace(/\D/g, '')
    let sum = 0
    for (let i = 0; i < d.length; i++) {
      let n = Number(d[d.length - 1 - i])
      if (i % 2) { n *= 2; if (n > 9) n -= 9 }
      sum += n
    }
    if (sum % 10 === 0) return true
  }
  return false
}
export const SENSITIVE_MSG = 'This looks like a card or Social Security number, so it was not saved. Please take it out.'
