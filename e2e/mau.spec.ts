import { expect, test } from '@playwright/test'
import { hurry, playAll, start } from './play.ts'
for (const [id, way] of [['l', 'cham'], ['m', 'keo']] as const)
  test(`bài mẫu: chữ ${id} đủ 8 bước bằng ${way}`, async ({ page }, info) => {
    const errs: string[] = [], out: string[] = []
    page.on('pageerror', (e) => errs.push(e.message))
    page.on('request', (r) => { if (!/^(http:\/\/localhost:4173|data:|blob:)/.test(r.url())) out.push(r.url()) })
    await hurry(page, 4); await start(page)
    let k = 0
    await playAll(page, id, way, async (n) => { if (n !== 'xong') { await page.waitForTimeout(400); await page.screenshot({ path: `.cache/shots/${info.project.name}-${id}-${n}.png` }) } k++ })
    expect(errs).toEqual([]); expect(out, 'không gửi gì ra ngoài').toEqual([])
  })
