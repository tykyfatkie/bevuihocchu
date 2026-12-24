// Bien 15 hinh SVG tam thanh WebP va tao bieu tuong ung dung.
import { readdirSync } from 'node:fs'
import sharp from 'sharp'
for (const f of readdirSync('art/words')) await sharp(`art/words/${f}`, { density: 144 }).resize(256, 256).webp({ quality: 86 }).toFile(`public/img/words/${f.replace('.svg', '.webp')}`)
const src = 'public/img/mascot/original-mascot.webp' // cao 720
const head = await sharp(src).extract({ left: 70, top: 0, width: 390, height: 440 }).resize({ width: 400 }).toBuffer()
for (const s of [192, 512]) {
  const bg = await sharp({ create: { width: 512, height: 512, channels: 4, background: '#71C2ED' } }).composite([{ input: head, left: 56, top: 44 }]).png().toBuffer()
  await sharp(bg).resize(s, s).png({ palette: true, quality: 85 }).toFile(`public/icon-${s}.png`)
}
