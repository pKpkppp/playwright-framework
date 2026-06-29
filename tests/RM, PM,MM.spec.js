import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(180000);

  // =========================
  // Login - Invalid
  // =========================
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admina');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('dmin123');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Sign In →' }).click();
  await page.waitForTimeout(1000);

  // =========================
  // Login - Valid
  // =========================
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Sign In →' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // Settings
  // =========================
  await page.getByRole('button', { name: '⚙ Settings ▶' }).waitFor();
  await page.getByRole('button', { name: '⚙ Settings ▶' }).click();
  await page.waitForTimeout(1000);

  // =========================
  // Role Management
  // =========================
  await page.getByRole('link', { name: 'Role Management' }).waitFor();
  await page.getByRole('link', { name: 'Role Management' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Add Role
  await page.getByRole('link', { name: '+ Add Role' }).waitFor();
  await page.getByRole('link', { name: '+ Add Role' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'e.g. Manager, Viewer, Editor' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. Manager, Viewer, Editor' }).fill('Super Admin');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Create Role' }).waitFor();
  await page.getByRole('button', { name: 'Create Role' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Edit Role
  await page.getByRole('link', { name: 'Edit' }).nth(1).waitFor();
  await page.getByRole('link', { name: 'Edit' }).nth(1).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox').waitFor();
  await page.getByRole('textbox').fill('Test Manager 1 Test Edit');
  await page.waitForTimeout(1000);

  await page.getByRole('combobox').waitFor();
  await page.getByRole('combobox').selectOption('0');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Save Changes' }).waitFor();
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Search Roles
  await page.getByRole('textbox', { name: 'Search roles…' }).waitFor();
  await page.getByRole('textbox', { name: 'Search roles…' }).fill('Super Admin');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Search roles…' }).fill('');
  await page.waitForTimeout(1000);

  // =========================
  // Module Management
  // =========================
  await page.getByRole('link', { name: 'Module Management' }).waitFor();
  await page.getByRole('link', { name: 'Module Management' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Add Module 1
  await page.getByRole('link', { name: '+ Add Module' }).waitFor();
  await page.getByRole('link', { name: '+ Add Module' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'e.g. Reports, Analytics' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. Reports, Analytics' }).fill('Test Dashboards');
  await page.waitForTimeout(1000);

  await page.locator('select[name="parent_id"]').waitFor();
  await page.locator('select[name="parent_id"]').selectOption('7');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Create Module' }).waitFor();
  await page.getByRole('button', { name: 'Create Module' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Edit Module
  await page.getByRole('link', { name: 'Edit' }).first().waitFor();
  await page.getByRole('link', { name: 'Edit' }).first().click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.locator('select[name="parent_id"]').waitFor();
  await page.locator('select[name="parent_id"]').selectOption('3');
  await page.waitForTimeout(1000);

  await page.locator('select[name="status"]').waitFor();
  await page.locator('select[name="status"]').selectOption('0');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Save Changes' }).waitFor();
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Add Module 2
  await page.getByRole('link', { name: '+ Add Module' }).waitFor();
  await page.getByRole('link', { name: '+ Add Module' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'e.g. Reports, Analytics' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. Reports, Analytics' }).fill('Test Dashboard 1');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Create Module' }).waitFor();
  await page.getByRole('button', { name: 'Create Module' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Search Modules
  await page.getByRole('textbox', { name: 'Search modules…' }).waitFor();
  await page.getByRole('textbox', { name: 'Search modules…' }).fill('test');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Search modules…' }).fill('');
  await page.waitForTimeout(1000);

  // =========================
  // Permission Management
  // =========================
  await page.getByRole('link', { name: 'Permission Management' }).waitFor();
  await page.getByRole('link', { name: 'Permission Management' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Toggle All Permissions
  await page.getByRole('checkbox', { name: 'Toggle all Read' }).waitFor();
  await page.getByRole('checkbox', { name: 'Toggle all Read' }).check();
  await page.waitForTimeout(1000);

  await page.getByRole('checkbox', { name: 'Toggle all Write' }).waitFor();
  await page.getByRole('checkbox', { name: 'Toggle all Write' }).check();
  await page.waitForTimeout(1000);

  await page.getByRole('checkbox', { name: 'Toggle all Delete' }).waitFor();
  await page.getByRole('checkbox', { name: 'Toggle all Delete' }).check();
  await page.waitForTimeout(1000);

  // Select Role
  await page.getByRole('combobox').waitFor();
  await page.getByRole('combobox').selectOption('1');
  await page.waitForTimeout(1000);

  // Navigate to Role Permissions Page
  await page.goto('https://setuosuat.easysys.co.uk/permissions?role_id=1');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Toggle All Permissions for Role 1
  await page.getByRole('checkbox', { name: 'Toggle all Read' }).waitFor();
  await page.getByRole('checkbox', { name: 'Toggle all Read' }).check();
  await page.waitForTimeout(1000);

  await page.getByRole('checkbox', { name: 'Toggle all Write' }).waitFor();
  await page.getByRole('checkbox', { name: 'Toggle all Write' }).check();
  await page.waitForTimeout(1000);

  await page.getByRole('checkbox', { name: 'Toggle all Delete' }).waitFor();
  await page.getByRole('checkbox', { name: 'Toggle all Delete' }).check();
  await page.waitForTimeout(1000);

  // Uncheck Specific Permissions
  await page.locator('input[name="perm[15][read]"]').waitFor();
  await page.locator('input[name="perm[15][read]"]').uncheck();
  await page.waitForTimeout(1000);

  await page.locator('input[name="perm[11][read]"]').waitFor();
  await page.locator('input[name="perm[11][read]"]').uncheck();
  await page.waitForTimeout(1000);

  await page.locator('input[name="perm[9][read]"]').waitFor();
  await page.locator('input[name="perm[9][read]"]').uncheck();
  await page.waitForTimeout(1000);

  await page.locator('input[name="perm[4][read]"]').waitFor();
  await page.locator('input[name="perm[4][read]"]').uncheck();
  await page.waitForTimeout(1000);

  // Save Permissions
  await page.getByRole('button', { name: 'Save Permissions' }).waitFor();
  await page.getByRole('button', { name: 'Save Permissions' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Test Dashboards Permission
  await page.getByRole('link', { name: 'Test Dashboards' }).waitFor();
  await page.getByRole('link', { name: 'Test Dashboards' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Save Permissions' }).waitFor();
  await page.getByRole('button', { name: 'Save Permissions' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // Back to Settings
  // =========================
  await page.getByRole('button', { name: '⚙ Settings ▶' }).waitFor();
  await page.getByRole('button', { name: '⚙ Settings ▶' }).click();
  await page.waitForTimeout(1000);
});