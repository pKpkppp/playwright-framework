import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(180000);

  // =========================
  // Login
  // =========================
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Sign In →' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // User Management Section
  // =========================
  await page.getByRole('link', { name: '👤 User Management' }).waitFor();
  await page.getByRole('link', { name: '👤 User Management' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // Add User
  // =========================
  await page.getByRole('link', { name: '+ Add User' }).waitFor();
  await page.getByRole('link', { name: '+ Add User' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Username
  await page.getByRole('textbox', { name: 'e.g. john.doe' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. john.doe' }).fill('Test Adding User');
  await page.waitForTimeout(1000);

  // Password
  await page.getByRole('textbox', { name: 'Minimum 6 characters' }).waitFor();
  await page.getByRole('textbox', { name: 'Minimum 6 characters' }).fill('Test@12345');
  await page.waitForTimeout(1000);

  // Email
  await page.getByRole('textbox', { name: 'user@example.com' }).waitFor();
  await page.getByRole('textbox', { name: 'user@example.com' }).fill('test5667@gmail.com');
  await page.waitForTimeout(1000);

  // Phone Number
  await page.getByRole('textbox', { name: 'Phone number' }).waitFor();
  await page.getByRole('textbox', { name: 'Phone number' }).fill('9876543210');
  await page.waitForTimeout(1000);

  // Select Role
  await page.locator('select[name="role_id"]').waitFor();
  await page.locator('select[name="role_id"]').selectOption('1');
  await page.waitForTimeout(1000);

  // =========================
  // Create User
  // =========================
  await page.getByRole('button', { name: 'Create User' }).waitFor();
  await page.getByRole('button', { name: 'Create User' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Close Dialog if present
  try {
    const closeDialog = page.getByRole('button', { name: 'Close this dialog' });
    const isVisible = await closeDialog.isVisible();
    if (isVisible) {
      await closeDialog.click();
      await page.waitForTimeout(1000);
    }
  } catch {
    // No dialog appeared, continue
  }

  // =========================
  // Back to User Management List
  // =========================
  await page.getByRole('link', { name: '👤 User Management' }).waitFor();
  await page.getByRole('link', { name: '👤 User Management' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);
});