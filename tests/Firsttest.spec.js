// @ts-check
const { test, expect } = require('@playwright/test');

test('Launch ParaBank application', async ({ page }) => {
  // Navigate to the ParaBank site with a timeout for slow connections
  await page.goto('https://parabank.parasoft.com/parabank/index.htm', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  // Verify the page title
  await expect(page).toHaveTitle('ParaBank | Welcome | Online Banking');
});
