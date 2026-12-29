import type { Words } from './db'

/** The only file in the app that sends anything. It sends one recording, after the person taps yes for it. */
const MAX_BYTES = 4_000_000
const problems: Record<string, string> = {
  code: 'That tester code did not work. Check it and try again.',
  long: 'This recording is too long to turn into text. About 10 minutes is the most for now.',
}
const FAILED = 'It did not work. Your recording is still safe on this phone. Try again later.'
export const tooLong = (b: Blob) => b.size > MAX_BYTES

let on: Promise<boolean> | undefined
/** Asks our own server whether this is switched on. Sends nothing about the person. */
export const textIsOn = () => (on ??= fetch('/api/transcribe').then((r) => r.json()).then((d: { on?: boolean }) => d.on === true).catch(() => { on = undefined; return false }))

export async function sendForText(blob: Blob, code: string): Promise<{ words: Words } | { error: string }> {
  if (tooLong(blob)) return { error: problems.long! }
  if (!navigator.onLine) return { error: 'You are offline. Try again when you have a signal.' }
  try {
    const r = await fetch('/api/transcribe', { method: 'POST', headers: { 'Content-Type': blob.type.split(';')[0]!, 'x-tester-code': encodeURIComponent(code.trim()) }, body: blob })
    const d = await r.json() as { words?: Words; error?: string }
    if (!r.ok || !d.words) return { error: problems[d.error ?? ''] ?? FAILED }
    return d.words.length ? { words: d.words } : { error: 'No words were heard in this recording. Play it to check the sound.' }
  } catch { return { error: FAILED } }
}
