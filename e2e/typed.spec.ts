import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

test.use({ serviceWorkers: 'block' })
async function record(page: Page) {
  await page.goto('/listen')
  await page.getByRole('button', { name: /They said yes/ }).click()
  await page.waitForTimeout(2500)
  await page.getByRole('region', { name: 'Listening now' }).getByRole('button', { name: 'Stop and save' }).click()
  await expect(page.locator('audio').first()).toBeVisible()
}
const ask = (page: Page) => page.getByRole('button', { name: /^Turn into text/ }).first()

test('a recording becomes text only after a yes', async ({ page }) => {
  const sent: string[] = []
  await page.route('**/api/transcribe', async (r) => {
    if (r.request().method() === 'GET') return r.fulfill({ json: { on: true } })
    const code = r.request().headers()['x-tester-code']!
    sent.push(code)
    return code === 'pass' ? r.fulfill({ json: { words: [{ who: 0, text: 'What is the full price?' }, { who: 1, text: 'Nine thousand dollars.' }] } }) : r.fulfill({ status: 401, json: { error: 'code' } })
  })
  await record(page)
  await ask(page).click()
  await expect(page.getByRole('heading', { name: 'Send this recording off your phone?' })).toBeFocused()
  await page.getByRole('button', { name: 'No, keep it on my phone' }).click()
  await expect(page.getByText('Not sent. It stays on this phone.')).toBeVisible()
  expect(sent).toEqual([])
  await ask(page).click()
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()).violations).toEqual([])
  await page.getByLabel('Tester code').fill('wrong')
  await page.getByRole('button', { name: 'Yes, send it' }).click()
  await expect(page.getByText('That tester code did not work.')).toBeVisible()
  await page.getByLabel('Tester code').fill('pass')
  await page.getByRole('button', { name: 'Yes, send it' }).click()
  await expect(page.getByText('The text is saved on this phone.')).toBeVisible()
  expect(sent).toEqual(['wrong', 'pass'])
  await page.reload()
  await page.getByText('Read what was said').click()
  await expect(page.getByText('Person 2: Nine thousand dollars.')).toBeVisible()
  await expect(page.locator('audio')).toHaveCount(1)
  page.once('dialog', (d) => d.accept())
  await page.getByRole('button', { name: /^Delete the text/ }).click()
  await page.reload()
  await expect(ask(page)).toBeVisible()
  await expect(page.locator('audio')).toHaveCount(1)
})
test('when it is switched off, nothing offers to send a recording', async ({ page }) => {
  await record(page)
  await expect(page.getByRole('button', { name: /Turn into text/ })).toHaveCount(0)
})
