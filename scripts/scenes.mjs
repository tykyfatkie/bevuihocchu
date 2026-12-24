// Doi 4 anh nen PNG goc sang WebP 1672 x 941. Khong sua tep PNG.
import { statSync } from 'node:fs'
import sharp from 'sharp'
const dir = 'public/img/scene/'
const map = { 'Rainbow Meadow': 'vuon', 'Toy Factory': 'nha-may', 'Woodland Clearing': 'rung', 'Countryside Station': 'ga' }
import { readdirSync } from 'node:fs'
for (const f of readdirSync(dir).filter((x) => x.endsWith('.png'))) {
  const k = Object.keys(map).find((x) => f.includes(x)); if (!k) { console.log('bo qua', f); continue }
  await sharp(dir + f).webp({ quality: 72, effort: 6 }).toFile(`${dir}${map[k]}.webp`)
  console.log(map[k], Math.round(statSync(dir + f).size / 1024), '->', Math.round(statSync(`${dir}${map[k]}.webp`).size / 1024), 'KB')
}
