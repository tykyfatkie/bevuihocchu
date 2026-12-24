// Chup cac man hinh o nhieu co man hinh vao .cache/shots (can npm run preview dang chay)
import { chromium } from '@playwright/test'
const b = await chromium.launch()
await Promise.all([[1920, 1080], [1024, 768], [844, 390]].map(async ([width, height]) => {
  const p = await b.newPage({ viewport: { width, height } }), s = async (n) => { await p.waitForTimeout(900); await p.screenshot({ path: `.cache/shots/${width}-${n}.png` }) }
  await p.goto('http://localhost:4173/'); await s('bia')
  await p.getByRole('button', { name: 'Bắt đầu' }).click({ force: true }); await s('nha')
  for (const h of ['chu/ee/6', 'chu/aw/8', 'chu/m/5', 'chu/m/6', 'chu/m/7', 'chu/m/8', 'phu-huynh']) { await p.evaluate((h) => { location.hash = '#/' + h }, h); await s(h.replaceAll('/', '-')) }
}))
await b.close()
