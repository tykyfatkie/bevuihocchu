import { svelte } from '@sveltejs/vite-plugin-svelte'
import { VitePWA } from 'vite-plugin-pwa'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, rmSync } from 'node:fs'
import { defineConfig } from 'vitest/config'

// Kho ngoại tuyến đổi tên khi hình hoặc tiếng đổi, để máy đã mở trang nhận giọng mới dù tên tệp giữ nguyên
const h = createHash('sha1')
for (const d of ['public/audio', 'public/img'])
  for (const f of readdirSync(d, { recursive: true, withFileTypes: true }).filter((f) => f.isFile() && !f.name.endsWith('.png')))
    h.update(f.name).update(readFileSync(`${f.parentPath}/${f.name}`))
const KHO = `noi-dung-${h.digest('hex').slice(0, 8)}`

export default defineConfig({
  define: { __KHO__: JSON.stringify(KHO) },
  base: './',
  plugins: [
    svelte(),
    {
      // Ảnh PNG gốc của mascot và nền nằm cạnh WebP nhưng không đưa vào bản build
      name: 'bo-png-goc', apply: 'build', enforce: 'post',
      closeBundle() {
        for (const d of ['dist/img/mascot/', 'dist/img/scene/']) for (const f of readdirSync(d)) if (f.endsWith('.png') || f.startsWith('original')) rmSync(d + f)
      },
    },
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      manifest: {
        name: 'Bé vui khám phá chữ cái', short_name: 'Bé vui học chữ', lang: 'vi',
        display: 'fullscreen', orientation: 'landscape', background_color: '#71C2ED', theme_color: '#71C2ED',
        icons: [192, 512].map((s) => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any' })),
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2,svg}'],
        clientsClaim: true, skipWaiting: true,
        runtimeCaching: [{
          urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/(audio|img)\//.test(url.pathname),
          handler: 'CacheFirst',
          options: { cacheName: KHO, cacheableResponse: { statuses: [200] } },
        }],
      },
    }),
  ],
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
})
