import { expect, test } from '@playwright/test'
// 4G giả lập: 9 Mbps, trễ 170 ms. vite preview không nén, nên số thật trên CDN có nén sẽ nhanh hơn.
test('trang bìa hiện trong 2,5 giây trên mạng 4G', async ({ page }) => {
  const c = await page.context().newCDPSession(page)
  await c.send('Network.emulateNetworkConditions', { offline: false, latency: 170, downloadThroughput: (9e6 / 8), uploadThroughput: (9e6 / 8) })
  const t = Date.now(); await page.goto('/', { waitUntil: 'commit' })
  await expect(page.getByRole('button', { name: 'Bắt đầu' })).toBeVisible()
  await page.waitForFunction(() => [...document.images].length >= 2 && [...document.images].every((i) => i.complete && i.naturalWidth))
  const ms = Date.now() - t; console.log('trang bìa:', ms, 'ms'); expect(ms).toBeLessThan(2500)
})
