import { expect, test } from '@playwright/test'
import { data, hurry, playAll, start } from './play.ts'
for (const [i, l] of data.letters.entries())
  if (!['l', 'm'].includes(l.id)) test(`chữ ${l.lower} đủ 8 bước`, async ({ page }) => {
    const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message))
    await hurry(page, 10); await start(page)
    await playAll(page, l.id, i % 2 ? 'keo' : 'cham', async (n) => { if (['4', '6', '8'].includes(n)) await page.screenshot({ path: `.cache/shots/all-${l.id}-${n}.png` }) })
    expect(errs).toEqual([])
  })
