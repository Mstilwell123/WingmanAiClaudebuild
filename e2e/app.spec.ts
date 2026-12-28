import { readFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')
const H = (p: Page, name: string | RegExp) => expect(p.getByRole('heading', { level: 1, name })).toBeVisible()

const scan = async (p: Page) => expect((await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()).violations).toEqual([])
/** While filming, the words on screen and every button are clear of the header and bottom bar. */
const inView = async (p: Page, words: string) => {
  const top = (await p.locator('header').boundingBox())!, bar = (await p.locator('.bar').boundingBox())!
  for (const l of [p.getByText(words), p.getByRole('button', { name: 'Turn sound off' }), p.getByRole('button', { name: 'Stop and save' })]) {
    const b = (await l.boundingBox())!
    expect(b.y).toBeGreaterThanOrEqual(top.y + top.height)
    expect(b.y + b.height).toBeLessThanOrEqual(bar.y)
  }
}
const hasAudio = (p: Page) => p.locator('.thumbs video').evaluate(async (v: HTMLVideoElement) => {
  const buf = await (await fetch(v.src)).arrayBuffer()
  return new AudioContext().decodeAudioData(buf).then((b) => b.getChannelData(0).some((x) => Math.abs(x) > 0.01), () => false)
})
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
  await expect(page.getByRole('button', { name: /Start video/ })).toHaveCount(0)
})
test('accident: whole flow, silent video, packet, delete, nothing uploaded', async ({ page }) => {
  const sent: string[] = []
  page.on('request', (r) => { if (r.method() !== 'GET' || !/^(http:\/\/localhost:4173|blob:|data:)/.test(r.url())) sent.push(`${r.method()} ${r.url()}`) })
  await toScene(page)
  await page.getByRole('button', { name: 'Start video without sound' }).click()
  await expect(page.getByText(/Recording video, no sound/)).toBeVisible()
  for (let n = 0; n < 7; n++) await page.getByRole('button', { name: n % 2 ? 'Skip' : 'Got it, next' }).click()
  await page.waitForTimeout(2500)
  await page.getByRole('button', { name: 'Stop and save' }).click()
  await expect(page.getByText('Video saved on this device.')).toBeVisible()
  expect(await hasAudio(page)).toBe(false)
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
for (const height of [844, 667]) test(`video with sound (${height} tall): spoken notice first, sound saved`, async ({ page }) => {
  await page.setViewportSize({ width: 375, height })
  await toScene(page)
  await page.getByRole('button', { name: 'Start video with sound' }).click()
  await expect(page.getByText('Say this out loud now:')).toBeVisible()
  await expect(page.getByText(/● I'm recording video and sound/)).toBeVisible()
  await inView(page, 'Say this out loud now:')
  await scan(page)
  await page.waitForTimeout(3000)
  await page.getByRole('button', { name: 'I said it, next' }).click()
  await expect(page.getByText(/1 of 7/)).toBeVisible()
  await inView(page, '1 of 7: Wide view of the scene')
  await page.getByRole('button', { name: 'Stop and save' }).click()
  await expect(page.getByText(/Walkaround, with sound/)).toBeVisible()
  expect(await hasAudio(page)).toBe(true)
})
test('turning sound off right away leaves the rest silent', async ({ page }) => {
  await toScene(page)
  await page.getByRole('button', { name: 'Start video with sound' }).click()
  await page.getByRole('button', { name: 'Turn sound off' }).click()
  await expect(page.getByText(/Recording video, no sound/)).toBeVisible()
  await expect(page.getByText(/1 of 7/)).toBeVisible()
  await page.waitForTimeout(3000)
  await page.getByRole('button', { name: 'Stop and save' }).click()
  await expect(page.getByText('Video saved on this device.')).toBeVisible()
  const loudAfter1s = await page.locator('.thumbs video').evaluate(async (v: HTMLVideoElement) => {
    const b = await new AudioContext().decodeAudioData(await (await fetch(v.src)).arrayBuffer())
    return b.getChannelData(0).slice(b.sampleRate).some((x) => Math.abs(x) > 0.01)
  })
  expect(loudAfter1s).toBe(false)
})
test('insurer details: time of the crash, missing list, claim number in the packet', async ({ page }) => {
  await toScene(page)
  await tab(page, 'Details')
  await page.getByRole('button', { name: /use the time now/ }).click()
  await expect(page.getByLabel('Date and time it happened')).toHaveValue(/20\d\d/)
  await page.getByLabel('Street, cross street').fill('Main St at 3rd')
  await scan(page)
  await tab(page, 'At home')
  await page.getByLabel('Your claim number').fill('CLM-77')
  await tab(page, 'Packet')
  await page.getByText(/Insurers often ask for 13 more things/).click()
  await expect(page.getByText('Their policy number')).toBeVisible()
  await page.getByRole('button', { name: 'Build Accident Packet' }).click()
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Save accident-packet/ }).click()])
  const html = readFileSync(await dl.path(), 'utf8')
  for (const s of ['Date and time it happened', 'Main St at 3rd', 'CLM-77']) expect(html).toContain(s)
})
const begin = async (p: Page, name: RegExp = /start listening/i) => { await p.getByRole('button', { name }).click(); await expect(p.getByRole('button', { name: 'Stop and save' })).toBeInViewport({ ratio: 1 }) }
test('listen: ask first, keeps going across pages, save, play, delete; nothing uploaded', async ({ page }) => {
  const sent: string[] = []
  page.on('request', (r) => { if (r.method() !== 'GET' || !/^(http:\/\/localhost:4173|blob:|data:)/.test(r.url())) sent.push(r.url()) })
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Tap to listen' })).toBeInViewport({ ratio: 1 })
  await page.getByRole('link', { name: 'Tap to listen' }).click()
  await H(page, 'Listen with me')
  await page.getByRole('link', { name: 'Doctor', exact: true }).click()
  await H(page, 'Doctor visit')
  await page.getByRole('button', { name: 'They said no' }).click()
  await expect(page.getByText(/Could you write down the main points/)).toBeVisible()
  await expect(page.getByRole('button', { name: /start listening/ })).toHaveCount(0)
  await page.getByRole('button', { name: 'Go back' }).click()
  await begin(page)
  await expect(page.getByText(/Is that okay with everyone/)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Questions to ask' })).toBeVisible()
  await scan(page)
  await expect(page.locator('.next')).toContainText('What is this test for')
  await page.getByRole('button', { name: 'Next question' }).click()
  await expect(page.locator('.next')).toContainText('Why do I need this treatment?')
  await expect.poll(() => page.locator('.wave i').evaluateAll((b) => b.some((x) => x.getBoundingClientRect().height > 12))).toBe(true) // the bars follow real sound
  await page.getByRole('link', { name: 'Home', exact: true }).click()
  await expect(page.getByRole('timer')).toHaveText(/0:0[2-9]/)
  await page.evaluate(() => scrollTo(0, 9999))
  await expect(page.getByRole('button', { name: 'Stop and save' })).toBeInViewport({ ratio: 1 })
  await page.getByRole('button', { name: 'Stop and save' }).click()
  await expect(page.getByRole('timer')).toHaveCount(0)
  await page.goto('/listen')
  await expect(page.getByRole('heading', { name: 'Doctor visit' })).toBeVisible()
  const loud = await page.locator('audio').evaluate(async (v: HTMLAudioElement) => {
    const b = await new AudioContext().decodeAudioData(await (await fetch(v.src)).arrayBuffer())
    return b.duration > 1.5 && b.getChannelData(0).some((x) => Math.abs(x) > 0.01)
  })
  expect(loud).toBe(true)
  await scan(page)
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('link', { name: 'Save a copy' }).click()])
  expect(dl.suggestedFilename()).toMatch(/^doctor-visit-.*\.(m4a|webm)$/)
  page.on('dialog', (d) => d.accept())
  await page.getByRole('button', { name: /Delete recording/ }).click()
  await expect(page.locator('audio')).toHaveCount(0)
  expect(sent).toEqual([])
})
test('listen: right words for police, scam calls and an attorney', async ({ page }) => {
  await page.goto('/category/cat-71')
  await expect(page.getByText(/Never reach for your phone/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'They said no' })).toHaveCount(0)
  await page.goto('/category/cat-19')
  await expect(page.getByText(/Hang up or step away first/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Start a voice note' })).toBeVisible()
  await page.goto('/listen/attorney')
  await begin(page)
  await expect(page.getByRole('listitem').filter({ hasText: 'What deadlines do I have?' })).toBeVisible()
})
test('listen: a dark screen, a phone call or a video saves it first', async ({ page }) => {
  await page.goto('/listen')
  await begin(page)
  await page.waitForTimeout(1500)
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')) })
  await expect(page.getByText(/Listening stopped because you left/)).toBeVisible()
  await expect(page.locator('audio')).toHaveCount(1)
  await page.goto('/category/cat-08')
  await begin(page, /voice note/)
  await page.waitForTimeout(1500)
  await page.getByRole('link', { name: /^Call / }).first().click()
  await expect(page.getByText('Saved on this device.')).toBeVisible()
  await toScene(page)
  await tab(page, 'What to say')
  await begin(page)
  await page.waitForTimeout(1500)
  await tab(page, 'Scene')
  await page.getByRole('button', { name: 'Start video without sound' }).click()
  await expect(page.getByText(/Recording video, no sound/)).toBeVisible()
  await expect(page.getByRole('timer')).toHaveCount(0)
  await page.getByRole('button', { name: 'Stop and save' }).click()
  await page.goto('/listen')
  await expect(page.locator('audio')).toHaveCount(3)
})
test('contractor: three estimates, and how you feel during and after', async ({ page }) => {
  await page.goto('/category/cat-37')
  await expect(page.getByText('Get three written estimates for the same work.')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'What a good visit looks like' })).toBeVisible()
  for (const n of ['1. Consumer Protection Notice', '2. Notice of Procedure', '3. Information Notice to Owner About Construction Liens']) await expect(page.getByRole('heading', { name: n })).toBeVisible()
  const now = page.getByRole('group', { name: "While they're with you" }), later = page.getByRole('group', { name: 'After they leave' })
  await now.getByRole('button', { name: 'Rushed' }).click()
  await expect(now.getByRole('status')).toContainText("I don't sign the same day")
  await later.getByRole('button', { name: 'Relieved they left' }).click()
  await expect(later.getByRole('status')).toContainText('Pay attention to that')
  await expect(now.getByRole('button', { name: 'Rushed' })).toHaveAttribute('aria-pressed', 'true')
  await scan(page)
})
test('opening the dialer saves the running video first', async ({ page }) => {
  await page.goto('/accident')
  await page.getByRole('button', { name: /someone you trust/ }).click()
  await page.getByLabel('Name').fill('Sam')
  await page.getByLabel('Phone number').fill('555-010-1234')
  await page.getByRole('button', { name: 'Save contact' }).click()
  await expect(page.getByRole('link', { name: 'Call My Wingman: Sam' })).toBeVisible() // saved
  await toScene(page)
  await page.getByRole('button', { name: 'Start video without sound' }).click()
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
  const paths = ['/', '/category/cat-06', '/medical', '/medical/health-insurance', '/medical/emergency', '/listen', '/listen/attorney', '/emergency', '/emergency/paid', '/emergency/known', '/emergency/home', '/emergency/deadline', '/accident', '/accident/unsafe', ...['scene', 'details', 'talk', 'home', 'packet'].map((x) => `${rec}/${x}`)]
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
