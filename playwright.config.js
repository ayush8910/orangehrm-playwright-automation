import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,
  expect: { timeout: 5000 },
  retries: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on-first-retry',
    screenshot: 'only-on-failure',
    baseURL: 'https://opensource-demo.orangehrmlive.com/',
    actionTimeout: 10 * 1000
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } }
  ]
});
