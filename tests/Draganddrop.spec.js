import { test, expect } from '@playwright/test';

test.only('Drag and Drop demo on jQueryUI', async ({ page }) => {

  // Step 1: Navigate to the target website
  await page.goto('https://jqueryui.com/droppable/');

  // Step 2: Switch to the iframe that contains the drag & drop elements
  const pageIFrame = page.frameLocator("//iframe[@class='demo-frame']");

  // Step 3: Locate the draggable and droppable elements inside the iframe
  const toDrag = pageIFrame.locator("//*[@id='draggable']");
  const toDrop = pageIFrame.locator("//*[@id='droppable']");

  // Step 4: Perform the drag-and-drop action
  await toDrag.dragTo(toDrop);

  // Step 5: Wait briefly to observe the result
  await page.waitForTimeout(2000);

  // Step 6: Verify that the drop was successful
  await expect(toDrop).toHaveText('Dropped!');

  console.log("✅ Drag and drop operation completed successfully!");
});
