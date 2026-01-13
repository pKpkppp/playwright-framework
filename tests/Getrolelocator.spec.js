const { test, expect } = require('@playwright/test');

test('Launch Salesforce login page', async ({ page }) => {
  // Go to Salesforce login page
  await page.goto('https://login.salesforce.com/');

  // Type username
  await page.getByRole('textbox', { name: 'Username' }).fill('testuser@example.com');

  // Type password
  await page.getByRole('textbox', { name: 'Password' }).fill('MySecurePassword');

  // Click the "Log In" button
  await page.getByRole('button', { name: 'Log In' }).click();

  // Verify page title or any post-login change
  await expect(page).toHaveTitle(/Home|Login/i);
});
