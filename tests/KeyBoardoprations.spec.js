import { test, expect } from '@playwright/test';

test.only('Keyboard operations demo', async ({ page }) => {

  // Step 1: Go to the website
  await page.goto('https://textbox.johnjago.com/');

  // Step 2: Type text in the textarea
  await page.keyboard.type('Hello World!');

  // Step 3: Move the cursor one word to the left
  await page.keyboard.press('ArrowLeft');

  // Step 4: Hold Shift and move cursor left (selecting text)
  await page.keyboard.down('Shift');
  for (let i = 0; i < 'World!'.length; i++) {
    await page.keyboard.press('ArrowLeft');
  }
  await page.keyboard.up('Shift');

  // Step 5: Press Backspace to delete the selected text
  await page.keyboard.press('Backspace');

  // Step 6: Verify the remaining text (optional)
  const text = await page.locator('//textarea').inputValue();
  console.log('Final Text:', text); // Expected output: "Hello "

  await page.waitForTimeout(3000);
});
