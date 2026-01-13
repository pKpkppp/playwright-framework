import { test, expect } from '@playwright/test';

test.only('Right click and double click demo', async ({ page }) => {

  // Step 1: Navigate to the target page
  await page.goto('https://textbox.johnjago.com/');

  // Step 2: Type some text into the textarea with a delay
  await page.locator("//textarea").pressSequentially("RCV Academy", { delay: 100 });

  // Step 3: Perform Double Click action
  await page.locator("//textarea").dblclick();
  console.log('✅ Successfully performed Double Click on textarea');

  // Step 4: Perform Right Click (Context Click) action
  await page.locator("//textarea").click({ button: "right" });
  console.log('✅ Successfully performed Right Click on textarea');

  // Step 5: Optional — Wait to visually confirm in headed mode
  await page.waitForTimeout(3000);

  // Step 6: Assertion (optional) — confirm textarea is still visible
  await expect(page.locator("//textarea")).toBeVisible();

  console.log('🎯 Test Completed Successfully — Double Click and Right Click actions executed.');
  
});
