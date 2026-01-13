import { test, expect } from '@playwright/test';

test('Handle multiple windows or tabs', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  // Navigate to the website
  await page.goto("https://training.rcvacademy.com/");

  // Wait for new tab to open when an image is clicked
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator("(//img)[3]").click()
  ]);

  // Wait for the new page to load
  await newPage.waitForLoadState();

  // Perform actions on the new tab
  await newPage.locator("//button[@aria-label='Install']").click();
  await page.waitForTimeout(2000);

  await newPage.locator("(//button[contains(text(),'Cancel')])[2]").click();
  await page.waitForTimeout(2000);

  await newPage.close();
});
