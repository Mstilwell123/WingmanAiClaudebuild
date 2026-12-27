/** Work in progress (a running video, a half-typed note) registers here and is saved before the dialer opens. */
const pending = new Set<() => Promise<void>>()
export const onFlush = (f: () => Promise<void>) => { pending.add(f); return () => { pending.delete(f) } }
/** A stuck save must never block a call, least of all 911. Saving carries on behind the dialer. */
export const maxWait = (tel: string) => (tel === '911' || tel === '988' ? 300 : 2000)
export async function flushThenDial(tel: string, dial = (href: string) => { location.href = href }) {
  const saves = Promise.allSettled([...pending].map((f) => f()))
  await Promise.race([saves, new Promise((done) => setTimeout(done, maxWait(tel)))])
  dial(`tel:${tel}`)
}
