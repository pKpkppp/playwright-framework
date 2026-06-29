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
  // Blog Section
  // =========================
  await page.getByRole('link', { name: '✍️ Blog' }).waitFor();
  await page.getByRole('link', { name: '✍️ Blog' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: '+ New Blog Post' }).waitFor();
  await page.getByRole('link', { name: '+ New Blog Post' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // Blog Title
  await page.getByRole('textbox', { name: 'Enter a compelling blog title…' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter a compelling blog title…' }).fill(
    'How to Choose the Right Career Path After 12th'
  );
  await page.waitForTimeout(1000);

  // Banner Image
  await page.locator('input[name="banner_image"]').waitFor({ state: 'attached' });
  await page.locator('input[name="banner_image"]').setInputFiles(
    'C:\\Users\\PrashantKumar\\Pictures\\Screenshots\\Screenshot 2025-03-24 132936.png'
  );
  await page.waitForTimeout(1000);

  // Thumbnail Image
  await page.locator('input[name="thumbnail_image"]').waitFor({ state: 'attached' });
  await page.locator('input[name="thumbnail_image"]').setInputFiles(
    'C:\\Users\\PrashantKumar\\Pictures\\Screenshots\\Screenshot 2025-03-26 164934.png'
  );
  await page.waitForTimeout(1000);

  // Blog Content Editor
  const blogEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await blogEditor.waitFor();
  await blogEditor.click();
  await page.waitForTimeout(1000);

  await page.keyboard.type(
    'Choosing the right career path after 12th is one of the most important decisions in a student\'s life. With hundreds of options available across science, commerce, and arts streams, it can be overwhelming to decide the best direction.'
  );
  await page.waitForTimeout(1000);

  await page.keyboard.press('Enter');
  await page.keyboard.type(
    'Start by identifying your interests, strengths, and long-term goals. Take career aptitude tests and speak with professionals in fields you are curious about.'
  );
  await page.waitForTimeout(1000);

  await page.keyboard.press('Enter');
  await page.keyboard.type(
    'Consider factors like entrance exams required, top colleges offering the course, duration of the program, and future job market demand before making a final decision.'
  );
  await page.waitForTimeout(1000);

  // Publish
  await page.getByRole('button', { name: 'Publish Blog Post' }).waitFor();
  await page.getByRole('button', { name: 'Publish Blog Post' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);
});