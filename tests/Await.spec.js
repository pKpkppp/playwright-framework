// @ts-check
const { test, expect } = require('@playwright/test');

// 'test' function is async → allows using 'await' inside
test('Launch ParaBank application', async ({ page }) => {

  // Await waits until the Promise (page.goto) is resolved
  await page.goto('https://parabank.parasoft.com/parabank/index.htm', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  // Example of Playwright Promise: page.title() returns a Promise
  const titlePromise = page.title();  // returns a Promise
  const title = await titlePromise;   // waits for Promise to resolve

  // Verify the page title using expect
  await expect(page).toHaveTitle('ParaBank | Welcome | Online Banking');

  // You can also handle Promise directly without await (less clean):
  page.title().then(t => {
    console.log("Page title (Promise resolved):", t);
  });
});
