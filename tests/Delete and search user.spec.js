import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://setuosuat.easysys.co.uk/login');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  await page.getByRole('textbox', { name: 'Enter your username' }).click();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');

  await page.waitForTimeout(500);

  await page.getByRole('textbox', { name: 'Enter your password' }).click();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');

  await page.waitForTimeout(500);

  await page.getByRole('button', { name: 'Sign In →' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  await page.getByRole('link', { name: '👤 User Management' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Delete First User
  await page.getByRole('link', { name: 'Delete' }).first().click();
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Yes, delete it' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Delete Second User
  await page.getByRole('link', { name: 'Delete' }).first().click();
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Yes, delete it' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Add User and Cancel
  await page.getByRole('button', { name: '+ + Add User' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  await page.getByRole('link', { name: 'Cancel' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Search User
  await page.getByRole('textbox', { name: 'Search users…' }).click();
  await page.waitForTimeout(500);

  await page.getByRole('textbox', { name: 'Search users…' }).fill('sgi');
  await page.waitForTimeout(3000);

  // Open User Details
  await page.getByRole('cell', { name: 'S SGI-010 ⧉' }).getByRole('button').click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);

  // Search Exact User
  await page.getByRole('textbox', { name: 'Search users…' }).click();
  await page.waitForTimeout(500);

  await page.getByRole('textbox', { name: 'Search users…' }).click();
  await page.waitForTimeout(500);

  await page.getByRole('textbox', { name: 'Search users…' }).fill('SGI-010');
  await page.waitForTimeout(2000);

  await page.getByText('SGI-010').click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

  await page.getByText(
    'Users Manage system users and their access roles + Add User ⌕ / 1 results #'
  ).click();

  await page.waitForTimeout(1000);

  // Back Navigation
  await page.getByRole('link', { name: '↶' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
});