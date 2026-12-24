import { expect, test } from '@playwright/test'
import { data, hurry, playAll, start } from './play.ts'
test('mở một chữ, ngắt mạng, tải lại trang: chữ đó vẫn đủ hình và tiếng', async ({ page, context }) => {
  await start(page); await page.evaluate(() => { location.hash = '#/chu/m/1' })
  await expect(page.locator('html')).toHaveAttribute('data-offline', /\bm\b/, { timeout: 60_000 })
  await page.evaluate(() => navigator.serviceWorker.ready)
  await context.setOffline(true)
  const lost: string[] = []; page.on('requestfailed', (r) => lost.push(new URL(r.url()).pathname))
  await hurry(page, 8); await page.reload(); await start(page)
  await playAll(page, 'm', 'cham')
  const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src))
  expect(broken).toEqual([])
  expect(lost.filter((x) => !/nhac-nen/.test(x)), data.lessons.length + ' bài').toEqual([])
})
