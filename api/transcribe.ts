import { createHash, timingSafeEqual } from 'node:crypto'

/** Turns one recording into text. It runs only when the person said yes on their phone.
 *  Off until both DEEPGRAM_API_KEY and TRANSCRIBE_CODE are set in the hosting settings.
 *  Nothing is stored or logged here, and mip_opt_out asks Deepgram not to keep the audio or train on it. */
export const config = { maxDuration: 120 }
const MAX_BYTES = 4_000_000 // the host refuses anything over 4.5 MB
const LISTEN = 'https://api.deepgram.com/v1/listen?model=nova-3&language=en&smart_format=true&utterances=true&diarize_model=latest&mip_opt_out=true'

const send = (status: number, body: object) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const setup = () => { const { DEEPGRAM_API_KEY: key, TRANSCRIBE_CODE: code } = process.env; return key && code ? { key, code } : undefined }
const hash = (s: string) => createHash('sha256').update(s).digest()
interface Heard { results?: { utterances?: { speaker?: number; transcript?: string }[]; channels?: { alternatives?: { transcript?: string }[] }[] } }

export const GET = () => send(200, { on: !!setup() })

export async function POST(req: Request): Promise<Response> {
  const s = setup()
  if (!s) return send(503, { error: 'off' })
  if (!timingSafeEqual(hash(req.headers.get('x-tester-code') ?? ''), hash(encodeURIComponent(s.code.trim())))) return send(401, { error: 'code' })
  const type = (req.headers.get('content-type') ?? '').split(';')[0]!
  if (!['audio/mp4', 'audio/webm'].includes(type)) return send(415, { error: 'type' })
  if (Number(req.headers.get('content-length')) > MAX_BYTES) return send(413, { error: 'long' })
  const audio = await req.arrayBuffer()
  if (!audio.byteLength) return send(400, { error: 'empty' })
  if (audio.byteLength > MAX_BYTES) return send(413, { error: 'long' })
  try {
    const r = await fetch(LISTEN, { method: 'POST', headers: { Authorization: `Token ${s.key}`, 'Content-Type': type }, body: audio, signal: AbortSignal.timeout(110_000) })
    if (!r.ok) return send(502, { error: 'failed' })
    const { results } = await r.json() as Heard
    const said = results?.utterances?.length
      ? results.utterances.map((u) => ({ who: u.speaker ?? 0, text: u.transcript ?? '' }))
      : [{ who: 0, text: results?.channels?.[0]?.alternatives?.[0]?.transcript ?? '' }]
    const words: { who: number; text: string }[] = []
    for (const u of said) {
      const text = u.text.trim(), last = words.at(-1)
      if (!text) continue
      if (last?.who === u.who) last.text += ` ${text}`
      else words.push({ who: u.who, text })
    }
    return send(200, { words })
  } catch { return send(502, { error: 'failed' }) }
}
