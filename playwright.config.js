// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* Run tests sequentially (not in parallel) */
  fullyParallel: false,

  /* Fail the build on CI if .only is left */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Run tests using a single worker */
  workers: 1,

  /* Reporter type */
  reporter: 'html',

  /* Shared settings */
  use: {
    trace: 'on-first-retry',
    headless: false, // optional, runs tests with browser UI
  },

  /* ✅ Use only one browser (Chromium) */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
