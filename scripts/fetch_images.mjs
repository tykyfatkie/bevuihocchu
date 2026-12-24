// Tai hinh Fluent Emoji 3D (MIT) o mot commit co dinh, thu nho 256 px, nen WebP. Chay lai thi bo qua hinh da co.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
const REPO = 'microsoft/fluentui-emoji'
const lock = JSON.parse(readFileSync('scripts/fluent.lock.json', 'utf8'))
mkdirSync('.cache/fluent', { recursive: true }); mkdirSync('public/img/words', { recursive: true })
const words = JSON.parse(readFileSync('src/data/words.json', 'utf8'))
const jobs = Object.entries(words).filter(([, w]) => w.fluent)
async function one([slug, w]) {
  const raw = `.cache/fluent/${slug}.png`
  if (!existsSync(raw)) {
    const url = `https://raw.githubusercontent.com/${REPO}/${lock.commit}/${encodeURI(lock.paths[w.fluent])}`
    const r = await fetch(url); if (!r.ok) throw new Error(`${slug}: ${r.status}`)
    writeFileSync(raw, Buffer.from(await r.arrayBuffer()))
  }
  await sharp(raw).resize(256, 256, { fit: 'contain', background: '#0000' }).webp({ quality: 82 }).toFile(`public/img/words/${slug}.webp`)
}
for (let i = 0; i < jobs.length; i += 6) await Promise.all(jobs.slice(i, i + 6).map(one))
if (!existsSync('public/licenses/fluent-emoji.txt')) {
  mkdirSync('public/licenses', { recursive: true })
  const r = await fetch(`https://raw.githubusercontent.com/${REPO}/${lock.commit}/LICENSE`); writeFileSync('public/licenses/fluent-emoji.txt', await r.text())
}
console.log('xong', jobs.length)
