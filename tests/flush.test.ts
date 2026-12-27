import { expect, it } from 'vitest'
import { flushThenDial, onFlush } from '../src/lib/flush'

it('dials 911 within half a second even if a save hangs', async () => {
  const off = onFlush(() => new Promise<void>(() => {}))
  const start = Date.now()
  let href = ''
  await flushThenDial('911', (h) => { href = h })
  off()
  expect(href).toBe('tel:911')
  expect(Date.now() - start).toBeLessThan(500)
})
it('waits for a quick save, and dials even if the save fails', async () => {
  const seen: string[] = []
  const a = onFlush(async () => { await new Promise((r) => setTimeout(r, 50)); seen.push('saved') })
  const b = onFlush(async () => { throw new Error('full') })
  await flushThenDial('555', (h) => { seen.push(h) })
  a(); b()
  expect(seen).toEqual(['saved', 'tel:555'])
})
