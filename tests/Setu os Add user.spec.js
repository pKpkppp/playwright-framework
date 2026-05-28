import { test, expect } from '@playwright/test';

test('Create and Edit User', async ({ page }) => {

  // Login
  await page.goto('http://setuosuat.easysys.co.uk/login');
  await page.waitForLoadState('networkidle');

  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');
  await page.getByRole('button', { name: 'Sign In →' }).click();

  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  // Navigate to User Management
  await page.getByRole('link', { name: '👤 User Management' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  // Add User
  await page.getByRole('link', { name: '+ Add User' }).click();

  await expect(
    page.getByRole('textbox', { name: 'e.g. john.doe' })
  ).toBeVisible();

  await page.waitForTimeout(1000);

  // User Details
  await page.getByRole('textbox', { name: 'e.g. john.doe' })
    .fill('Test auto user');

  await page.waitForTimeout(500);

  await page.getByRole('textbox', { name: 'Minimum 6 characters' })
    .fill('test4562');

  await page.waitForTimeout(500);

  await page.getByRole('textbox', { name: 'user@example.com' })
    .fill('test567@gmail.com');

  await page.waitForTimeout(500);

  await page.getByRole('textbox', { name: 'Phone number' })
    .fill('989787444');

  await page.waitForTimeout(500);

  await page.locator('select[name="role_id"]').selectOption('6');

  await page.waitForTimeout(1000);

  // Create User
  await page.getByRole('button', { name: 'Create User' }).click();

  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Search User
   //await page.getByText('Test auto user').click();

  //await page.waitForTimeout(1000);

  // Edit User
  await page.getByRole('link', { name: 'Edit' }).first().click();

  await expect(
    page.getByRole('textbox', { name: 'Leave blank to keep current' })
  ).toBeVisible();

  await page.waitForTimeout(1000);

  // Update Password
  await page.getByRole('textbox', { name: 'Leave blank to keep current' })
    .fill('test56778@');

  await page.waitForTimeout(1000);

  // Save Changes
  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  // Back
  await page.getByRole('link', { name: '↶' }).click();

  await page.waitForLoadState('networkidle');
});