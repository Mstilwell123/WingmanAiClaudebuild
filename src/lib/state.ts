import { useSyncExternalStore } from 'react'
import { states } from '../data/states'

/** The person's state, kept only on this device. '' = not asked yet, 'skip' = asked and skipped. */
const KEY = 'wingman-state'
const subs = new Set<() => void>()
const read = () => { try { const v = localStorage.getItem(KEY) ?? ''; return v === 'skip' || Object.hasOwn(states, v) ? v : '' } catch { return '' } }
let value = read()
export function setState(v: string) {
  value = v
  try { localStorage.setItem(KEY, v) } catch { /* Private browsing: it lasts until the app closes. */ }
  subs.forEach((f) => f())
}
const useRaw = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => value, () => value)
export const useAsked = () => useRaw() !== ''
/** Two-letter code, or undefined when it isn't set. */
export const useStateCode = () => { const v = useRaw(); return v && v !== 'skip' ? v : undefined }
