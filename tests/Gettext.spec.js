const { test, expect } = require('@playwright/test');

test('Launch application and open Forgot Password page', async ({ page }) => {
  // Navigate to Salesforce login page
  await page.goto('https://login.salesforce.com/');

  // Wait 10 seconds before clicking (optional)
  await page.waitForTimeout(10000);

  // Click on "Forgot Your Password?" link
  await page.getByText('Forgot Your Password?').click();

  // Wait for navigation to complete
  await page.waitForLoadState('domcontentloaded');

  // Assert that new page URL contains 'forgotpassword'
  await expect(page).toHaveURL(/forgotpassword/i);

  // Optional: Verify that page contains heading or label related to password reset
  await expect(page.getByRole('heading', { name: /forgot your password/i })).toBeVisible();
});
