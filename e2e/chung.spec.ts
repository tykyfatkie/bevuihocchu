import { expect, test, type Page } from '@playwright/test'
import { data, hurry, open, settled, start } from './play.ts'

type Ev = { type: string; key: string; t: number }
const spy = (p: Page) => p.addInitScript(() => { const w = window as unknown as { ev: unknown[] }; w.ev = []; addEventListener('bvhc:voice', (e) => w.ev.push({ ...(e as CustomEvent).detail, t: performance.now() })) })
const events = (p: Page) => p.evaluate(() => (window as unknown as { ev: Ev[] }).ev)

test('Nghe lại phát đúng câu đang hiện', async ({ page }) => {
  await spy(page); await start(page); await open(page, 'm', 3)
  await expect(page.getByTestId('loi')).toHaveText('Con chạm vào từng hình để nghe tên nhé!')
  await page.getByRole('button', { name: 'Mèo' }).click({ force: true })
  await expect(page.getByTestId('loi')).toHaveText('Mèo')
  await page.getByRole('button', { name: 'Nghe lại' }).click()
  expect((await events(page)).filter((e) => e.type === 'play').at(-1)!.key).toBe('tu/meo')
})
test('chạm liên tục nhiều thẻ không chồng tiếng', async ({ page }) => {
  await spy(page); await start(page); await open(page, 'm', 3)
  await expect(page.getByRole('button', { name: 'Mèo' })).toBeVisible()
  for (let i = 0; i < 3; i++) for (const w of ['Mèo', 'Mũ', 'Mẹ', 'Máy bay']) await page.getByRole('button', { name: w }).click({ force: true, noWaitAfter: true })
  let on = 0
  for (const e of await events(page)) { on += e.type === 'play' ? 1 : -1; expect(on).toBeLessThanOrEqual(1); expect(on).toBeGreaterThanOrEqual(0) }
})
test('thả sai: mảnh về chỗ cũ, sai 2 lần thì ô đúng sáng lên', async ({ page }) => {
  await start(page); await open(page, 'm', 8)
  const w = page.locator('[data-tu]').first(), slug = (await w.getAttribute('data-tu'))!
  const right = data.lessons.find((l: { id: string }) => l.id === 'l-m').train.l.includes(slug) ? 'l' : 'm', wrong = right === 'l' ? 'm' : 'l'
  for (let i = 0; i < 2; i++) { await w.click({ force: true }); await page.locator(`[data-toa="${wrong}"]`).click({ force: true }) }
  await expect(page.locator('[data-tu]')).toHaveCount(6)
  await expect(page.getByTestId('loi')).toHaveText('Gần đúng rồi, con thử lại nhé!')
  await expect(page.locator(`[data-toa="${right}"]`)).toHaveClass(/sang/)
  await expect(page.locator(`[data-toa="${wrong}"]`)).not.toHaveClass(/sang/)
})
test('tô ngược không được tính, vốt nhanh vẫn nhận', async ({ page }) => {
  await start(page); await open(page, 'l', 5)
  const s = page.getByTestId('to'); await expect(s).toBeVisible(); await page.waitForTimeout(500)
  const r = (await s.boundingBox())!, at = (x: number, y: number) => [r.x + (x * r.width) / 1000, r.y + (y * r.height) / 1000] as const
  await page.mouse.move(...at(355, 800)); await page.mouse.down(); await page.mouse.move(...at(355, 200), { steps: 20 }); await page.mouse.up()
  await expect(s).toHaveAttribute('data-net', '0'); await expect(s).toHaveAttribute('data-tien', '0.00')
  await page.mouse.move(...at(355, 185)); await page.mouse.down(); await page.mouse.move(...at(358, 822), { steps: 2 }); await page.mouse.up()
  await expect(s).toHaveAttribute('data-net', '1')
})
test('8 giây không chạm thì mascot nhắc và chỗ cần chạm sáng lên', async ({ page }) => {
  await hurry(page, 6); await start(page); await open(page, 'm', 1)
  await expect(page.getByRole('main').locator('button.sang').first()).toBeVisible({ timeout: 15_000 })
  await expect(page.locator('img.chi-tay')).toBeVisible()
})
test('mở lại đúng bước đang dở', async ({ page }) => {
  await start(page); await open(page, 'm', 4); await expect(page.getByRole('button', { name: 'Xem lại' })).toBeVisible()
  await start(page); await page.getByRole('button', { name: 'Nhà chữ m' }).click({ force: true })
  await expect(page).toHaveURL(/#\/chu\/m\/4$/)
})
test('trang phụ huynh chỉ mở khi giữ 3 giây, xóa được tiến độ', async ({ page }) => {
  await start(page); await open(page, 'm', 2); await expect(page.getByRole('button', { name: 'Làm lại' })).toBeVisible()
  await page.goto('/'); const d = page.getByRole('button', { name: /Dành cho phụ huynh/ }), b = (await d.boundingBox())!
  await page.mouse.move(b.x + 20, b.y + 20); await page.mouse.down(); await page.waitForTimeout(1200); await page.mouse.up()
  await expect(page.getByRole('button', { name: 'Bắt đầu' })).toBeVisible()
  await page.mouse.down(); await page.waitForTimeout(3300); await page.mouse.up()
  await expect(page.getByRole('heading', { name: 'Dành cho phụ huynh' })).toBeVisible()
  await page.getByRole('button', { name: 'Học lại từ đầu' }).click(); await page.getByRole('button', { name: 'Xóa tiến độ' }).click()
  await expect(page.getByText('Đã xóa tiến độ.')).toBeVisible()
  expect(await page.evaluate(() => JSON.parse(localStorage['be-vui-hoc-chu:1']).step)).toEqual({})
})
test('màn hình dọc hiện lời nhắc xoay máy', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 900 }); await page.goto('/')
  await expect(page.getByText('Con xoay ngang máy nhé!')).toBeVisible()
  await page.setViewportSize({ width: 900, height: 600 }); await expect(page.getByText('Con xoay ngang máy nhé!')).toBeHidden()
})
test('tắt nhạc, tắt tiếng được nhớ lại', async ({ page }) => {
  await start(page); await page.getByRole('button', { name: 'Tắt nhạc' }).click(); await page.getByRole('button', { name: 'Tắt tiếng' }).click()
  await start(page); await expect(page.getByRole('button', { name: 'Bật nhạc' })).toBeVisible(); await expect(page.getByRole('button', { name: 'Bật tiếng' })).toBeVisible()
})
test('bấm dồn dập lúc chuyển cảnh thì vào đúng màn chọn sau cùng, không kẹt mây', async ({ page }) => {
  await start(page); await settled(page)
  for (const h of ['#/chu/a/1', '#/nha', '#/chu/b/6', '#/chu/m/3', '#/chu/m/4', '#/chu/m/5']) { await page.evaluate((h) => { location.hash = h }, h); await page.waitForTimeout(130) }
  await settled(page)
  await expect(page.getByTestId('to')).toHaveAttribute('aria-label', 'Tô chữ m')
  await expect(page.locator('.man')).toBeHidden(); await expect(page.locator('.buoc')).toHaveCSS('opacity', '1')
})
test('máy bật giảm chuyển động thì đổi màn ngay, không có mây', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await start(page)
  await page.evaluate(() => { location.hash = '#/chu/m/3' })
  await expect(page.getByRole('button', { name: 'Mèo' })).toBeVisible()
  expect(await page.evaluate(() => 'chuyen' in document.documentElement.dataset)).toBe(false)
  await page.getByRole('button', { name: 'Mèo' }).hover(); await page.waitForTimeout(400)
  await expect(page.getByRole('button', { name: 'Mèo' })).toHaveCSS('scale', '1')
})
test('rê chuột thì thẻ nhô lên, rời ra thì về cũ', async ({ page }) => {
  await start(page); await open(page, 'm', 3); const b = page.getByRole('button', { name: 'Mèo' })
  await b.hover(); await expect(b).toHaveCSS('scale', '1.06')
  await page.mouse.move(5, 5); await expect(b).toHaveCSS('scale', '1')
})
test('lật trang dãy nhà thì không đọc lại câu hỏi', async ({ page }) => {
  await spy(page); await start(page); await open(page, 'm', 3)
  await page.evaluate(() => { location.hash = '#/nha' }); await settled(page)
  await page.mouse.click(5, 5) // đếm lại 8 giây, để lời nhắc không chen vào lúc đo
  await expect.poll(async () => (await events(page)).at(-1)).toMatchObject({ type: 'end', key: 'chung/chon-nha' })
  const n = (await events(page)).length
  await page.getByRole('button', { name: 'Dãy nhà sau' }).click(); await page.waitForTimeout(700)
  expect((await events(page)).length).toBe(n)
})
test('lời nhắc nghỉ một nhịp rồi mới đọc câu chỗ đang sáng', async ({ page }) => {
  await hurry(page, 4); await spy(page); await start(page); await open(page, 'm', 3)
  const sang = async () => { const e = await events(page), i = e.findIndex((x) => x.key === 'chung/cho-sang'); return i < 1 ? 0 : e[i].t - e[i - 1].t }
  await expect.poll(sang, { timeout: 20_000 }).toBeGreaterThan(230) // 1 giây, tua nhanh 4 lần
})
