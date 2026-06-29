// @ts-check
const { defineConfig, devices } = require('@playwright/test');
 
module.exports = defineConfig({
  testDir: './tests',
  globalSetup: './utils/globalSetup.js',
 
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
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['./utils/frameworkReporter.js'],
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
   
    // Capture a screenshot for every test and copy it into screenshots/
    screenshot: 'on',
   
    // Download path configuration
    acceptDownloads: true,
   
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
 
  // Save raw Playwright artifacts into this folder
  outputDir: 'test-results/artifacts',
});
 