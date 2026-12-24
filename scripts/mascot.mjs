// Doi anh mascot PNG goc sang WebP cao 720 px, cung ti le cho moi tu the. Khong sua tep PNG.
import { readdirSync, statSync } from 'node:fs'
import sharp from 'sharp'
const dir = 'public/img/mascot/'
const files = readdirSync(dir).filter((f) => f.endsWith('.png'))
for (const f of files) {
  const out = f.replace('.png', '.webp').replaceAll(' ', '-')
  const { data, info } = await sharp(dir + f).extractChannel(3).raw().toBuffer({ resolveWithObject: true })
  let x0 = info.width, x1 = 0, y0 = info.height, y1 = 0
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[y * info.width + x] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
  await sharp(dir + f).resize({ height: 720 }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(dir + out)
  console.log(out, `${Math.round(statSync(dir + f).size / 1024)} KB -> ${Math.round(statSync(dir + out).size / 1024)} KB`, 'khung', x0, y0, x1, y1)
}
