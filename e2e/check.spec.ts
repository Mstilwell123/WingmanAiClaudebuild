import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const h1 = (p: Page, name: string | RegExp) => expect(p.getByRole('heading', { level: 1, name })).toBeVisible()
const tap = (p: Page, name: string | RegExp) => p.getByRole('button', { name, exact: true }).click()
async function toWhat(p: Page, who: string | RegExp = 'Me') {
  await p.goto('/')
  await p.getByRole('link', { name: 'Help me figure this out' }).click()
  await tap(p, 'No'); await tap(p, 'No'); await tap(p, who)
  await h1(p, 'What happened?')
}
const say = async (p: Page, t: string) => { await p.getByLabel('A sentence or two is enough').fill(t); await tap(p, 'Next') }

test('safety answers leave the check', async ({ page }) => {
  await page.goto('/check')
  await tap(page, /not sure/)
  await h1(page, /call 911/)
  await page.goto('/check')
  await tap(page, /suicide/)
  await expect(page.getByRole('link', { name: 'Call 988' })).toBeVisible()
  await page.goto('/check')
  await tap(page, 'No'); await tap(page, 'Yes')
  await h1(page, /Stop/)
})
test('typed danger and crisis words are caught too', async ({ page }) => {
  await toWhat(page); await say(page, 'my dad has chest pain')
  await h1(page, /call 911/)
  await toWhat(page); await say(page, 'my brother wants to die')
  await expect(page.getByRole('link', { name: 'Call 988' })).toBeVisible()
})
test('helper gets steps, a recap and a topic; nothing is saved or sent', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const sent: string[] = []
  page.on('request', (r) => { if (r.method() !== 'GET' || !r.url().startsWith('http://localhost:4173')) sent.push(r.url()) })
  await toWhat(page, /My parent/)
  await say(page, 'Someone called mom about a new Medicare card')
  await tap(page, 'Medicare Phone Scams')
  await h1(page, /Medicare Phone Scams/)
  await expect(page.getByText('Start by asking what they want.')).toBeVisible()
  await tap(page, 'Copy these steps')
  await expect(page.getByText(/^Copied/)).toBeVisible()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  expect(copied).toContain('800-633-4227')
  expect(copied).not.toContain('mom')
  await page.getByRole('link', { name: 'Open Medicare Phone Scams' }).click()
  await expect(page.getByRole('heading', { name: 'Signs it is a scam' })).toBeVisible()
  expect(sent).toEqual([])
  expect(await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)])).toEqual(['wingman-state'])
})
test('card numbers are cleared; unknown topics do not guess', async ({ page }) => {
  await toWhat(page); await say(page, 'my card is 4111 1111 1111 1111')
  await expect(page.getByText(/so we cleared it/)).toBeVisible()
  await expect(page.getByLabel('A sentence or two is enough')).toHaveValue('')
  await say(page, 'zzz qqq')
  await h1(page, "We can't match that yet")
  await toWhat(page); await say(page, 'I got an eviction notice')
  await tap(page, 'Eviction Notices')
  await expect(page.getByRole('listitem').first()).toContainText("landlord's notice or court papers")
  await page.getByRole('link', { name: 'Open Eviction Notices' }).click()
  await expect(page.getByRole('heading', { name: 'Rules vary by state' })).toBeVisible()
})
test('every step is accessible and fits', async ({ page }) => {
  const ok = async (where: string) => {
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    expect(r.violations.map((v) => `${where} ${v.id} ${v.nodes[0]?.html}`)).toEqual([])
    for (const [w, z] of [[360, 100], [390, 150], [1440, 100], [390, 100]] as const) {
      await page.setViewportSize({ width: w, height: 844 })
      await page.evaluate((x) => { document.documentElement.style.fontSize = `${x}%` }, z)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${where} ${w}`).toBeLessThanOrEqual(0)
    }
  }
  await page.goto('/check'); await ok('danger')
  await tap(page, 'No'); await ok('pressure')
  await tap(page, 'No'); await ok('who')
  await tap(page, 'Me'); await ok('what')
  await say(page, 'the IRS called'); await ok('pick')
  await tap(page, 'IRS Phone Scams'); await ok('recap')
  await page.goto('/category/cat-23'); await ok('topic')
})
