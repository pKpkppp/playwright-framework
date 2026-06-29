import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).click();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');

  await page.getByRole('button', { name: 'Sign In →' }).waitFor();
  await page.getByRole('button', { name: 'Sign In →' }).click();

  await page.waitForLoadState('networkidle');

  await page.getByRole('link', { name: '🏫 University' }).waitFor();
  await page.getByRole('link', { name: '🏫 University' }).click();

  await page.waitForLoadState('networkidle');

  // View University
  await page.getByRole('link', { name: 'View' }).first().waitFor();
  await page.getByRole('link', { name: 'View' }).first().click();

  await page.waitForLoadState('networkidle');

  await page.getByRole('link', { name: '⭐ Reviews' }).waitFor();
  await page.getByRole('link', { name: '⭐ Reviews' }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: '💰 Avg Package' }).waitFor();
  await page.getByRole('link', { name: '💰 Avg Package' }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: '🏫 Courses' }).waitFor();
  await page.getByRole('link', { name: '🏫 Courses' }).click();

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();

  await page.waitForLoadState('networkidle');

  // Edit University
  await page.getByRole('link', { name: 'Edit' }).first().waitFor();
  await page.getByRole('link', { name: 'Edit' }).first().click();

  await page.waitForLoadState('networkidle');

  await page.locator('input[name="uni_name"]').waitFor();
  await page.locator('input[name="uni_name"]').click();
  await page.locator('input[name="uni_name"]').fill('Test University Edit');

  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Save Changes' }).waitFor();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.waitForLoadState('networkidle');

  // Website Popup
  const page1Promise = page.waitForEvent('popup');

  await page.getByRole('link', { name: '🌐 Website ↗' }).first().waitFor();
  await page.getByRole('link', { name: '🌐 Website ↗' }).first().click();

  const page1 = await page1Promise;

  await page1.waitForLoadState();

  await page1.close();

  // Verify Details
  await page.getByText('40,000').first().waitFor();
  await page.getByText('40,000').first().click();

  await page.waitForTimeout(1000);

  await page.getByText('🏆').first().waitFor();
  await page.getByText('🏆').first().click();

  await page.waitForTimeout(1000);

  // Pause University
  await page.getByRole('link', { name: '⏸' }).first().waitFor();
  await page.getByRole('link', { name: '⏸' }).first().click();

  await page.waitForLoadState('networkidle');

  // Delete University
  await page.getByRole('link', { name: '🗑' }).first().waitFor();
  await page.getByRole('link', { name: '🗑' }).first().click();

  await page.getByRole('button', { name: 'Yes, delete it' }).waitFor();
  await page.getByRole('button', { name: 'Yes, delete it' }).click();

  await page.waitForLoadState('networkidle');

  // Optional Validation
  // await expect(page.getByText(/deleted successfully/i)).toBeVisible();
}); 