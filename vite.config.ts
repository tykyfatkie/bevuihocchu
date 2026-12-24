import { svelte } from '@sveltejs/vite-plugin-svelte'
import { VitePWA } from 'vite-plugin-pwa'
import { readdirSync, rmSync } from 'node:fs'
import { defineConfig } from 'vitest/config'

export default defineConfig({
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
          options: { cacheName: 'noi-dung', cacheableResponse: { statuses: [200] } },
        }],
      },
    }),
  ],
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
})
