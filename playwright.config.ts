import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
  testDir: 'e2e', timeout: 150_000, workers: 4, fullyParallel: true, reporter: [['list']],
  use: { baseURL: 'http://localhost:4173', viewport: { width: 1280, height: 720 }, actionTimeout: 10_000 },
  webServer: { command: 'npx vite preview --port 4173 --strictPort', url: 'http://localhost:4173', reuseExistingServer: true },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 720 } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport: { width: 1180, height: 820 } }, testMatch: /(mau|chung)\.spec/ },
  ],
})
