import { readFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')
const H = (p: Page, name: string | RegExp) => expect(p.getByRole('heading', { level: 1, name })).toBeVisible()

async function toScene(p: Page) {
  await p.goto('/accident')
  await p.getByRole('button', { name: 'I was just in an accident' }).click()
  await p.getByRole('button', { name: 'No one is hurt' }).click()
  await p.getByRole('button', { name: "I'm safely away from traffic" }).click()
  await H(p, 'Scene')
}
const tab = (p: Page, name: string) => p.getByRole('navigation', { name: 'Accident steps' }).getByRole('link', { name, exact: true }).click()

test('scam help is one tap from every page, and essentials fit the first screen', async ({ page }) => {
  for (const path of ['/', '/medical', '/medical/doctor-visit', '/accident', '/category/cat-13', '/nope']) {
    await page.goto(path)
    const scam = page.getByRole('navigation', { name: 'Urgent help' }).getByRole('link', { name: 'Scam help' })
    expect((await scam.boundingBox())!.width).toBeLessThan(120)
    await scam.click()
    await H(page, /Stop/)
  }
  for (const [w, h] of [[390, 844], [360, 800]] as const) {
    await page.setViewportSize({ width: w, height: h })
    await page.goto('/emergency')
    for (const l of [page.getByText("I'm hanging up now"), page.getByRole('link', { name: /877-908-3360/ }), page.getByRole('button', { name: /someone you trust/ })]) {
      const b = (await l.boundingBox())!
      expect(b.y + b.height).toBeLessThanOrEqual(h)
    }
  }
})
test('150% text: exit line and helpline still on the first screen', async ({ page }) => {
  await page.goto('/emergency')
  await page.addStyleTag({ content: 'html{font-size:150%}' })
  for (const l of [page.getByText("I'm hanging up now"), page.getByRole('link', { name: /877-908-3360/ })]) {
    const b = (await l.boundingBox())!
    expect(b.y + b.height).toBeLessThanOrEqual(844)
  }
})
test('danger shows 911 and nothing else', async ({ page }) => {
  await page.goto('/emergency')
  await page.getByRole('link', { name: 'Someone is in danger' }).click()
  await H(page, /call 911/)
  await expect(page.locator('main a')).toHaveCount(1)
})
test('someone I know: no trusted-contact step', async ({ page }) => {
  await page.goto('/emergency/known')
  await expect(page.getByRole('heading', { name: 'Adult Protective Services' })).toBeVisible()
  await expect(page.getByText(/trusted contact|Wingman:/i)).toHaveCount(0)
})
test('medical: exact line on every screen, emergency routes to 911 and 988', async ({ page }) => {
  for (const p of ['', '/doctor-visit', '/health-insurance', '/senior-care', '/emergency']) {
    await page.goto(`/medical${p}`)
    await expect(page.getByText('WingmanAI helps you prepare. Your doctor makes the diagnosis.', { exact: true })).toBeVisible()
  }
  await expect(page.getByRole('link', { name: 'Call 911' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Call 988' })).toBeVisible()
})
test('search: crisis words show 988; a topic has words to say, sourced facts and people to call', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Or search for a topic').fill('suicidal')
  await expect(page.getByRole('link', { name: 'Call 988' })).toBeVisible()
  await page.goto('/category/cat-13')
  await expect(page.getByRole('heading', { name: 'What you can say' })).toBeVisible()
  await expect(page.getByRole('link', { name: /^Source: CFPB/ }).first()).toHaveAttribute('href', /^https:\/\//)
  await expect(page.getByRole('link', { name: 'Open website: Find free legal aid' })).toBeVisible()
})
test('accident: 911 before capture, and no walkaround when unsafe', async ({ page }) => {
  await page.goto('/accident')
  await page.getByRole('button', { name: 'I was just in an accident' }).click()
  await page.getByRole('button', { name: /Yes, or/ }).click()
  await H(page, 'Call 911 now')
  await page.goto(page.url().replace('/safety', '/scene')) // skipping ahead by address does not work
  await H(page, 'Call 911 now')
  await page.getByRole('button', { name: 'Help is on the way' }).click()
  await page.getByRole('button', { name: "I can't walk around safely" }).click()
  await expect(page.getByText('Take a photo from here')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Start walkaround video' })).toHaveCount(0)
})
test('accident: whole flow, silent video, packet, delete, nothing uploaded', async ({ page }) => {
  const sent: string[] = []
  page.on('request', (r) => { if (r.method() !== 'GET' || !/^(http:\/\/localhost:4173|blob:|data:)/.test(r.url())) sent.push(`${r.method()} ${r.url()}`) })
  await toScene(page)
  await page.getByRole('button', { name: 'Start walkaround video' }).click()
  await expect(page.getByText(/Recording video, no sound/)).toBeVisible()
  for (let n = 0; n < 7; n++) await page.getByRole('button', { name: n % 2 ? 'Skip' : 'Got it, next' }).click()
  await page.waitForTimeout(2500)
  await page.getByRole('button', { name: 'Stop and save' }).click()
  await expect(page.getByText('Video saved on this device.')).toBeVisible()
  const audio = await page.locator('.thumbs video').evaluate(async (v: HTMLVideoElement) => {
    const buf = await (await fetch(v.src)).arrayBuffer()
    return new AudioContext().decodeAudioData(buf).then(() => true, () => false)
  })
  expect(audio).toBe(false)
  await page.locator('input[type=file]').first().setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: png })
  await expect(page.locator('.thumbs img')).toHaveCount(1)

  await tab(page, 'Details')
  await page.getByLabel('Name', { exact: true }).fill('Pat <b>Driver</b>')
  await page.getByLabel('Policy number').fill('POL-123') // no pause before leaving the page
  await tab(page, 'What to say')
  await page.getByLabel('Your note').fill('card 4111 1111 1111 1111')
  await page.getByRole('button', { name: 'Save note' }).click()
  await expect(page.getByText(/was not saved/)).toBeVisible()
  await page.getByLabel('Your note').fill('He said the light was red')
  await tab(page, 'At home') // half-typed note is kept
  await page.getByRole('group', { name: /Door handles/ }).getByRole('button', { name: 'Problem' }).click()
  await page.getByLabel('Who, when and what was said').fill('Asked me to skip insurance')
  await page.getByRole('button', { name: 'Save to log' }).click()
  await expect(page.getByRole('heading', { name: /Phone call,/ })).toBeVisible()

  await page.reload()
  await tab(page, 'Packet')
  await page.getByRole('button', { name: 'Build Accident Packet' }).click()
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Save accident-packet/ }).click()])
  const html = readFileSync(await dl.path(), 'utf8')
  for (const s of ['Pat &lt;b&gt;Driver', 'POL-123', 'He said the light was red', 'Asked me to skip insurance', 'Problem found', 'data:image/png', '-video-walkaround']) expect(html).toContain(s)
  expect(html).not.toContain('4111')
  expect(sent).toEqual([])

  page.on('dialog', (d) => d.accept())
  await page.getByRole('button', { name: /Delete everything/ }).click()
  await H(page, 'Car accident')
  await expect(page.getByText('Saved on this device')).toHaveCount(0)
})
test('opening the dialer saves the running video first', async ({ page }) => {
  await page.goto('/accident')
  await page.getByRole('button', { name: /someone you trust/ }).click()
  await page.getByLabel('Name').fill('Sam')
  await page.getByLabel('Phone number').fill('555-010-1234')
  await page.getByRole('button', { name: 'Save contact' }).click()
  await toScene(page)
  await page.getByRole('button', { name: 'Start walkaround video' }).click()
  await page.waitForTimeout(2500)
  await page.getByRole('link', { name: 'Call My Wingman: Sam' }).click()
  await expect(page.getByText('Video saved on this device.')).toBeVisible()
  await expect(page.locator('.thumbs video')).toHaveCount(1)
})
test('works offline after one visit, and offline records survive a reload', async ({ page, context }) => {
  await page.goto('/')
  await page.evaluate(async () => { await navigator.serviceWorker.ready })
  await page.reload()
  await context.setOffline(true)
  await page.goto('/emergency')
  await H(page, /Stop/)
  await toScene(page)
  await tab(page, 'Details')
  await page.getByLabel('Phone number').fill('555-0100')
  await expect(page.getByText(/^Saved /).first()).toBeVisible()
  await page.reload()
  await expect(page.getByLabel('Phone number')).toHaveValue('555-0100')
})
test('accessible, no sideways scroll, big targets at every size', async ({ page }) => {
  await toScene(page)
  const rec = new URL(page.url()).pathname.replace('/scene', '')
  const paths = ['/', '/category/cat-06', '/medical', '/medical/health-insurance', '/medical/emergency', '/emergency', '/emergency/paid', '/emergency/known', '/emergency/home', '/emergency/deadline', '/accident', '/accident/unsafe', ...['scene', 'details', 'talk', 'home', 'packet'].map((x) => `${rec}/${x}`)]
  for (const path of paths) {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path)
    await page.waitForTimeout(150)
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(r.violations.map((v) => `${path} ${v.id}: ${v.nodes[0]?.html}`)).toEqual([])
    for (const [w, h, zoom] of [[390, 844, 100], [360, 800, 100], [390, 844, 150], [1440, 900, 100]] as const) {
      await page.setViewportSize({ width: w, height: h })
      await page.evaluate((z) => { document.documentElement.style.fontSize = `${z}%` }, zoom)
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${path} ${w} ${zoom}%`).toBeLessThanOrEqual(0)
    }
    const min = path.startsWith('/accident') ? 48 : 44
    const small = await page.locator('.btn, .tabs a, input, textarea').evaluateAll((els, m) => els.filter((e) => { const b = e.getBoundingClientRect(); return b.height > 0 && b.height < m }).map((e) => e.outerHTML.slice(0, 80)), min)
    expect(small, path).toEqual([])
  }
})
