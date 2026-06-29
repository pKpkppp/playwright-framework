import { test, expect } from '@playwright/test';

test('User Management - Edit User Validation', async ({ page }) => {

  // Login
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' })
    .fill('admin');

  await page.getByRole('textbox', { name: 'Enter your password' })
    .fill('admin123');

  await Promise.all([
    page.waitForLoadState('networkidle'),
    page.getByRole('button', { name: 'Sign In →' }).click()
  ]);

  // Navigate to User Management
  await page.getByRole('link', { name: '👤 User Management' }).click();

  await expect(page.getByRole('link', { name: 'Edit' }).first()).toBeVisible();

  // ==========================
  // Scenario 1 - Update Mobile
  // ==========================

  await page.getByRole('link', { name: 'Edit' }).first().click();

  await expect(page.locator('input[name="mobile"]')).toBeVisible();

  await page.locator('input[name="mobile"]')
    .fill('8785757885758');

  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.waitForLoadState('networkidle');

  // ==========================
  // Scenario 2 - Clear Mobile
  // ==========================

  await page.getByRole('link', { name: 'Edit' }).first().click();

  await expect(page.locator('input[name="mobile"]')).toBeVisible();

  await page.locator('input[name="mobile"]').fill('');

  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.waitForLoadState('networkidle');

  // Optional Validation
  // await expect(page.locator('text=Mobile is required')).toBeVisible();

  // ==========================
  // Scenario 3 - Clear Mobile
  // ==========================

  await page.getByRole('link', { name: 'Edit' }).first().click();

  await expect(page.locator('input[name="mobile"]')).toBeVisible();

  await page.locator('input[name="mobile"]').fill('');

  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.waitForLoadState('networkidle');

  // ==========================
  // Scenario 4 - Update Username
  // ==========================

  await page.getByRole('link', { name: 'Edit' }).first().click();

  const usernameField = page.locator('input[name="user_name"]');

  await expect(usernameField).toBeVisible();

  await usernameField.fill('Test auto user');

  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.waitForLoadState('networkidle');

  // ==========================
  // Scenario 5 - Clear Username
  // ==========================

  await page.getByRole('link', { name: 'Edit' }).first().click();

  await expect(usernameField).toBeVisible();

  await usernameField.fill('');

  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Wait for validation message or form state
  await page.waitForTimeout(1000);

  // Optional Validation
  // await expect(page.locator('text=Username is required')).toBeVisible();

  // ==========================
  // Cancel Edit
  // ==========================

  const cancelBtn = page.getByRole('link', { name: 'Cancel' });

  if (await cancelBtn.isVisible()) {
    await cancelBtn.click();
  }
});