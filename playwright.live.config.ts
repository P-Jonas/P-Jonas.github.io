import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/live.spec.ts',
  use: {
    baseURL: process.env.LIVE_SITE_URL ?? 'https://p-jonas.github.io',
    browserName: 'chromium',
  },
});
