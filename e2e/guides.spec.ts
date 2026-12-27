import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'

const cats = JSON.parse(readFileSync('src/data/categories.json', 'utf8')) as { id: string; name: string }[]
const topics = cats.filter((c) => c.id !== 'cat-01' && c.id !== 'cat-85')

// Four groups, so the slow accessibility scans can run side by side.
for (let g = 0; g < 4; g++) test(`every topic opens, is accessible and fits a small phone with large text (${g + 1} of 4)`, async ({ page }) => {
  test.setTimeout(180_000)
  await page.setViewportSize({ width: 360, height: 800 })
  for (const c of topics.filter((_, n) => n % 4 === g)) {
    await page.goto(`/category/${c.id}`)
    await expect(page.getByRole('heading', { level: 1, name: c.name, exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'What to do', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Talk to a person' })).toBeVisible()
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    expect(r.violations.map((v) => `${c.id} ${v.id} ${v.nodes[0]?.html}`)).toEqual([])
    await page.evaluate(() => { document.documentElement.style.fontSize = '150%' })
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), c.id).toBeLessThanOrEqual(0)
  }
})
