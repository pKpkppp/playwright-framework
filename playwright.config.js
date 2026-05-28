// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  
  /* Match test files */
  testMatch: '**/*.spec.js',

  /* Run tests sequentially (not in parallel) */
  fullyParallel: false,

  /* Fail the build on CI if .only is left */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Run tests using a single worker */
  workers: 1,

  /* Reporter type */
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],

  /* Timeout for each test */
  timeout: 60000,

  /* Shared settings */
  use: {
    trace: 'on-first-retry',
    headless: process.env.HEADLESS !== 'false',
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    
    // Enable video recording for failed tests
    video: 'retain-on-failure',
    
    // Screenshots on failure
    screenshot: 'only-on-failure',
    
    // Browser launch options
    launchOptions: {
      slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 200,
    },
  },

  /* ✅ Use only one browser (Chromium) */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  
  // Save test artifacts (screenshots, videos) into this folder
  outputDir: 'test-results/',
});
