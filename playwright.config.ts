import { defineConfig, devices } from '@playwright/test'

const isCI = Boolean(process.env.CI)
const PORT = 4173
// Must match `base` in vite.config.ts
const BASE_URL = `http://localhost:${PORT}/ingredients_pairing/`

/**
 * End-to-end tests run against the production build served by `vite preview`,
 * so they exercise the same bundle and base path that is deployed to GitHub Pages.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'data',
      testMatch: 'data.spec.ts',
    },
    {
      name: 'desktop',
      testIgnore: 'data.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile',
      testIgnore: 'data.spec.ts',
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: BASE_URL,
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
})
