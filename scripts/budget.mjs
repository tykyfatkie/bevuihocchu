// Do dung luong sau build so voi muc toi da trong CLAUDE.md (JavaScript, CSS, HTML nen Brotli).
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { brotliCompressSync } from 'node:zlib'
const KB = 1024, br = (f) => brotliCompressSync(readFileSync(f)).length, raw = (f) => statSync(f).size
const js = readdirSync('dist/assets').map((f) => `dist/assets/${f}`)
const html = readFileSync('dist/index.html', 'utf8'), first = [...html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)].map((m) => `dist/${m[1]}`)
const L = JSON.parse(readFileSync('src/data/letters.json')), out = []
const row = (n, v, max) => out.push({ 'Hạng mục': n, 'Đo được (KB)': Math.round(v / KB), 'Tối đa (KB)': max, 'Đạt': v <= max * KB })
const jsFirst = first.filter((f) => f.endsWith('.js')).reduce((a, f) => a + br(f), 0)
row('JavaScript lần đầu', jsFirst, 60)
const shell = js.reduce((a, f) => a + (f.endsWith('woff2') ? raw(f) : br(f)), 0) + br('dist/index.html') + br('dist/sw.js') + readdirSync('dist').filter((f) => f.startsWith('workbox')).reduce((a, f) => a + br(`dist/${f}`), 0)
row('Lần mở đầu tiên, gồm cả phần lưu để học ngoại tuyến', shell + raw('dist/img/scene/vuon.webp') + raw('dist/img/mascot/vay-tay.webp') + raw('dist/icon.svg'), 400)
row('Nhạc nền', raw('dist/audio/nhac-nen.mp3'), 1024)
let top = 0, who = ''
for (const l of L.letters) {
  const les = L.lessons.find((x) => x.letters.includes(l.id)), w = new Set([...l.words, ...Object.values(les.train).flat()])
  const au = `dist/audio/vi/`, files = [...['net', 'chung', l.id].flatMap((d) => { try { return readdirSync(au + d).map((f) => `${au}${d}/${f}`) } catch { return [] } }), ...[...w].flatMap((x) => [`dist/img/words/${x}.webp`, `${au}tu/${x}.mp3`])]
  const v = files.reduce((a, f) => { try { return a + raw(f) } catch { return a } }, 0)
  if (v > top) { top = v; who = l.id }
}
row(`Một chữ (nặng nhất: ${who})`, top, 1536)
console.table(out); if (out.some((o) => !o['Đạt'])) process.exit(1)
