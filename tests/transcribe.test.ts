import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { GET, POST } from '../api/transcribe'

const ask = (o: { code?: string; type?: string; body?: BodyInit } = {}) => POST(new Request('http://x/api/transcribe', { method: 'POST', headers: { 'content-type': o.type ?? 'audio/webm;codecs=opus', 'x-tester-code': o.code ?? 'pass' }, body: o.body ?? 'sound' }))
const reply = (results: object, status = 200) => vi.fn(async (_u: string, _o: RequestInit) => Response.json({ results }, { status }))
beforeEach(() => { vi.stubEnv('DEEPGRAM_API_KEY', 'k'); vi.stubEnv('TRANSCRIBE_CODE', 'pass') })
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

describe('turning a recording into text', () => {
  it('is off, and sends nothing, unless both settings exist', async () => {
    const f = reply({}); vi.stubGlobal('fetch', f)
    expect(await (await GET()).json()).toEqual({ on: true })
    for (const k of ['DEEPGRAM_API_KEY', 'TRANSCRIBE_CODE']) {
      vi.stubEnv(k, '')
      expect(await (await GET()).json()).toEqual({ on: false })
      expect((await ask({ code: '' })).status).toBe(503)
      vi.stubEnv(k, 'pass')
    }
    expect(f).not.toHaveBeenCalled()
  })
  it('refuses a wrong code, a wrong file, nothing, and too much', async () => {
    const f = reply({}); vi.stubGlobal('fetch', f)
    expect((await ask({ code: 'nope' })).status).toBe(401)
    expect((await ask({ type: 'text/plain' })).status).toBe(415)
    expect((await ask({ body: '' })).status).toBe(400)
    expect((await ask({ body: new Uint8Array(4_000_001) })).status).toBe(413)
    expect(f).not.toHaveBeenCalled()
  })
  it('asks for no training or keeping, joins each turn, and never gives out the key', async () => {
    const f = reply({ utterances: [{ speaker: 0, transcript: 'Hi.' }, { speaker: 0, transcript: 'How much?' }, { speaker: 1, transcript: 'Nine hundred.' }] })
    vi.stubGlobal('fetch', f)
    const r = await ask()
    expect(await r.json()).toEqual({ words: [{ who: 0, text: 'Hi. How much?' }, { who: 1, text: 'Nine hundred.' }] })
    expect(r.headers.get('cache-control')).toBe('no-store')
    expect(f.mock.calls[0]![0]).toMatch(/^https:\/\/api\.deepgram\.com\/v1\/listen\?.*mip_opt_out=true/)
    vi.stubGlobal('fetch', reply({ channels: [{ alternatives: [{ transcript: 'Only me.' }] }] }))
    expect(await (await ask()).json()).toEqual({ words: [{ who: 0, text: 'Only me.' }] })
    vi.stubGlobal('fetch', reply({ secret: 'k' }, 401))
    expect(await (await ask()).json()).toEqual({ error: 'failed' })
  })
})
