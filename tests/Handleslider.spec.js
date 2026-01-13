import { test, expect } from '@playwright/test';

test.only('Handle real-time slider on Flipkart', async ({ page }) => {

  // Step 1: Go to Flipkart
  await page.goto('https://www.flipkart.com/');

  // Step 2: Close the login popup (if it appears)
  try {
    await page.locator("button:has-text('✕')").click({ timeout: 3000 });
  } catch (e) {
    console.log("Login popup not found, continuing...");
  }

  // Step 3: Search for a product (e.g., Laptop)
  await page.locator("input[title='Search for Products, Brands and More']").fill('laptop');
  await page.keyboard.press('Enter');

  // Wait for page to load results
  await page.waitForTimeout(4000);

  // Step 4: Locate the slider (price range)
  // Flipkart has two sliders — left (min) and right (max)
  const leftSlider = page.locator("div._31Kbhn._28DFQy > div:nth-child(1)");
  const rightSlider = page.locator("div._31Kbhn._28DFQy > div:nth-child(2)");

  // Step 5: Move left slider to the right
  const boxLeft = await leftSlider.boundingBox();
  if (boxLeft) {
    await page.mouse.move(boxLeft.x + boxLeft.width / 2, boxLeft.y + boxLeft.height / 2);
    await page.mouse.down();
    await page.mouse.move(boxLeft.x + 80, boxLeft.y + boxLeft.height / 2);
    await page.mouse.up();
  }

  await page.waitForTimeout(2000);

  // Step 6: Move right slider to the left
  const boxRight = await rightSlider.boundingBox();
  if (boxRight) {
    await page.mouse.move(boxRight.x + boxRight.width / 2, boxRight.y + boxRight.height / 2);
    await page.mouse.down();
    await page.mouse.move(boxRight.x - 80, boxRight.y + boxRight.height / 2);
    await page.mouse.up();
  }

  // Step 7: Wait to observe slider effect
  await page.waitForTimeout(4000);

  console.log("✅ Slider handled successfully on Flipkart!");
});




