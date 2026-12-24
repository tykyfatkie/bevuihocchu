import { readFileSync } from 'node:fs'
import { expect, type Page } from '@playwright/test'
const J = (f: string) => JSON.parse(readFileSync(`src/data/${f}.json`, 'utf8'))
export const data = J('letters'), words = J('words')
export const strokes = (id: string) => J(`strokes/${id}`)

/** Chạy nhanh các bộ hẹn giờ để đi hết 29 chữ mà không phải chờ giọng đọc thật. */
export const hurry = (p: Page, k: number) => p.addInitScript((k) => { const f = window.setTimeout; window.setTimeout = ((fn: TimerHandler, ms = 0, ...a: unknown[]) => f(fn, ms / k, ...a)) as typeof window.setTimeout }, k)
export async function start(p: Page) {
  await p.goto('/'); await p.getByRole('button', { name: 'Bắt đầu' }).click({ force: true })
  await expect(p.getByRole('heading', { name: 'Chọn nhà chữ' })).toBeVisible()
}
/** Chờ hiệu ứng chuyển cảnh chạy xong. */
export const settled = (p: Page) => p.evaluate(async () => {
  const frame = () => new Promise((r) => requestAnimationFrame(r))
  for (let i = 0; i < 3; i++) await frame()
  while ('chuyen' in document.documentElement.dataset) await frame()
})
export const open = async (p: Page, id: string, step: number) => { await p.evaluate((h) => { location.hash = h }, `#/chu/${id}/${step}`); await settled(p) }
const done = (p: Page) => expect(p.getByRole('button', { name: 'Tiếp tục' })).toBeVisible({ timeout: 60_000 })

async function drag(p: Page, from: import('@playwright/test').Locator, to: import('@playwright/test').Locator) {
  const a = (await from.boundingBox())!, b = (await to.boundingBox())!
  await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await p.mouse.down()
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 5 }); await p.mouse.up()
}
export async function trace(p: Page, id: string, form = 'inHoa') {
  const svg = p.getByTestId('to'), st = strokes(id)[form].strokes
  for (let i = 0; i < st.length; i++) {
    await expect(svg).toHaveAttribute('data-net', String(i))
    const r = (await svg.boundingBox())!
    const pts = st[i].d.slice(1).split('L').map((s: string) => s.split(' ').map(Number)).map(([x, y]: number[]) => [r.x + (x * r.width) / 1000, r.y + (y * r.height) / 1000])
    await p.mouse.move(pts[0][0], pts[0][1]); await p.mouse.down()
    for (let k = 1; k < pts.length; k += 3) await p.mouse.move(pts[k][0], pts[k][1])
    await p.mouse.move(pts.at(-1)[0], pts.at(-1)[1]); await p.mouse.up()
  }
  await expect(svg).toHaveAttribute('data-net', String(st.length))
}
export async function factory(p: Page, way: 'keo' | 'cham') {
  const board = p.getByRole('button', { name: /Bảng lắp chữ/ })
  for (const f of ['in hoa', 'in thường', 'viết tay']) {
    await expect(p.getByRole('button', { name: `${f}` }).and(board)).toBeVisible({ timeout: 15_000 })
    const parts = p.locator('[data-manh^="net"]')
    for (let n = await parts.count(); n > 0; n--) {
      const one = p.locator(`[data-manh="${await parts.first().getAttribute('data-manh')}"]`)
      if (way === 'keo') await drag(p, one, board); else { await one.click({ force: true }); await board.click({ force: true }) }
      await expect(one).toHaveCount(0)
    }
  }
}
export async function train(p: Page, id: string, way: 'keo' | 'cham') {
  const ls = data.lessons.find((l: { letters: string[] }) => l.letters.includes(id))
  const wagon = (w: string) => ls.letters.find((x: string) => ls.train[x].includes(w))
  await expect(p.locator('[data-tu]')).toHaveCount(6)
  for (const w of await p.locator('[data-tu]').evaluateAll((e) => e.map((x) => (x as HTMLElement).dataset.tu!))) {
    const a = p.locator(`[data-tu="${w}"]`), b = p.locator(`[data-toa="${wagon(w)}"]`)
    if (way === 'keo') await drag(p, a, b); else { await a.click({ force: true }); await b.click({ force: true }) }
    await expect(a).toHaveCount(0)
  }
}
/** Đi hết 8 bước của một chữ như bé chơi thật. */
export async function playAll(p: Page, id: string, way: 'keo' | 'cham', shot?: (n: string) => Promise<unknown>) {
  const l = data.letters.find((x: { id: string }) => x.id === id)
  await open(p, id, 1)
  const next = async () => { await done(p); await shot?.('xong'); await p.getByRole('button', { name: 'Tiếp tục' }).click({ force: true }); await settled(p) }
  const click = async (n: string | RegExp, exact = true) => p.getByRole('main').getByRole('button', { name: n, exact }).click({ force: true })
  await expect(p.getByRole('main').getByRole('button', { name: /In hoa/ })).toBeVisible(); await shot?.('1')
  for (const f of [/In hoa/, /In thường/, /Viết tay/]) await click(f)
  await next(); await expect(p.getByRole('button', { name: 'Làm lại' })).toBeVisible(); await shot?.('2')
  await next(); await expect(p.getByRole('button', { name: words[l.words[0]].text, exact: true })).toBeVisible(); await shot?.('3')
  for (const w of l.words) await click(words[w].text)
  await next(); await expect(p.getByRole('button', { name: 'Xem lại' })).toBeVisible()
  await done(p); await shot?.('4')
  await next(); await expect(p.getByTestId('to')).toBeVisible(); await shot?.('5'); await trace(p, id)
  await next(); await expect(p.locator('[data-manh]').first()).toBeVisible(); await shot?.('6'); await factory(p, way)
  await next(); await expect(p.locator('[data-dung="true"]')).toHaveCount(5); await shot?.('7')
  for (let i = 0; i < 5; i++) await p.locator('[data-dung="true"]').nth(i).click({ force: true })
  await next(); await expect(p.locator('[data-toa]').first()).toBeVisible(); await shot?.('8'); await train(p, id, way)
  await next(); await expect(p.getByRole('button', { name: 'Chọn nhà khác' })).toBeVisible(); await shot?.('9')
  expect(await p.evaluate((id) => JSON.parse(localStorage['be-vui-hoc-chu:1']).stars[id], id)).toEqual(Array(8).fill(true))
}
