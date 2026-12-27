/** Work in progress (a running video, a half-typed note) registers here and is saved before the dialer opens. */
const pending = new Set<() => Promise<void>>()
export const onFlush = (f: () => Promise<void>) => { pending.add(f); return () => { pending.delete(f) } }
export async function flushThenDial(tel: string) {
  await Promise.allSettled([...pending].map((f) => f()))
  location.href = `tel:${tel}`
}
