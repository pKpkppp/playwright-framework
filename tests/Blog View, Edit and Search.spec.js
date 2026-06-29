import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(180000);

  // =========================
  // Login
  // =========================
  await page.goto('http://setuosuat.easysys.co.uk/login');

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
  // Blog Section
  // =========================
  await page.getByRole('link', { name: '✍️ Blog' }).waitFor();
  await page.getByRole('link', { name: '✍️ Blog' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // Edit Blog Post
  // =========================
  await page.getByRole('link', { name: 'Edit' }).first().waitFor();
  await page.getByRole('link', { name: 'Edit' }).first().click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Edit Blog Title
  await page.locator('#blog_title_inp').waitFor();
  await page.locator('#blog_title_inp').click();
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.locator('#blog_title_inp').fill('How to Choose the Right Career Path After 12th Edited by admin');
  await page.waitForTimeout(1000);

  // Click into Blog Content Editor
  const blogEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await blogEditor.waitFor();
  await blogEditor.click();
  await page.waitForTimeout(1000);

  // Add additional content
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await page.keyboard.type(
    'This blog post has been updated by the admin to include the latest career guidance trends and updated information for students after 12th grade.'
  );
  await page.waitForTimeout(1000);

  // =========================
  // Update Thumbnail Image (twice, final one wins)
  // =========================
  await page.locator('input[name="thumbnail_image"]').waitFor({ state: 'attached' });
  await page.locator('input[name="thumbnail_image"]').setInputFiles(
    'C:\\Users\\PrashantKumar\\Pictures\\Screenshots\\Screenshot 2025-04-17 185543.png'
  );
  await page.waitForTimeout(1000);

  await page.locator('input[name="thumbnail_image"]').setInputFiles(
    'C:\\Users\\PrashantKumar\\Pictures\\Screenshots\\Screenshot 2025-09-22 202603.png'
  );
  await page.waitForTimeout(1000);

  // =========================
  // Save Changes
  // =========================
  await page.getByRole('button', { name: 'Save Changes' }).waitFor();
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // Back to Blog List
  // =========================
  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // View Blog Post
  // =========================
  await page.getByRole('link', { name: '✍️ Blog' }).waitFor();
  await page.getByRole('link', { name: '✍️ Blog' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: 'View' }).first().waitFor();
  await page.getByRole('link', { name: 'View' }).first().click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // Back to Blog List
  // =========================
  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // =========================
  // Search Blog
  // =========================
  await page.getByRole('textbox', { name: 'Search blogs by title…' }).waitFor();
  await page.getByRole('textbox', { name: 'Search blogs by title…' }).fill('how to choose');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Search blogs by title…' }).fill('');
  await page.waitForTimeout(1000);

  // =========================
  // Delete Blog Post
  // =========================
  await page.getByRole('link', { name: '🗑' }).first().waitFor();
  await page.getByRole('link', { name: '🗑' }).first().click();
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Yes, delete it' }).waitFor();
  await page.getByRole('button', { name: 'Yes, delete it' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);
});