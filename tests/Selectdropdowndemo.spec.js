const { test, expect } = require('@playwright/test');

test('select dropdown demo', async ({ page }) => {
  // Step 1: Open the Salesforce Free Trial page
  await page.goto('https://www.salesforce.com/au/form/signup/freetrial-sales/');

  // Step 2: Click the Job Title field to open the custom dropdown
  const jobTitleField = page.locator('#UserTitle');
  await jobTitleField.click();

  // Step 3: Wait for the dropdown options to be visible
  await page.waitForSelector('text=Sales Manager ANZ', { state: 'visible' });

  // Step 4: Click the option you want from the dropdown
  await page.locator('text=Sales Manager ANZ').click();

  // Step 5: Wait a few seconds to visually confirm the result
  await page.waitForTimeout(3000);
});
