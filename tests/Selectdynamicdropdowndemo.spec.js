const { test, expect } = require('@playwright/test');

test('Select dynamic dropdown demo', async ({ page }) => {
  // Step 1: Go to Yatra website
  await page.goto('https://www.yatra.com/');

  // Step 2: Close the popup if it appears
  try {
    const closePopup = page.locator('span.style_cross_q1ZoV img[alt="cross"]');
    await closePopup.click({ timeout: 5000 });
    console.log('Popup closed successfully');
  } catch (error) {
    console.log('Popup not found, continuing...');
  }

  // Step 3: Interact with the "From" field
  const departFrom = page.locator('#BE_flight_origin_city');
  await departFrom.click();
  await departFrom.fill('New', { delay: 200 }); // Typing slowly to trigger dropdown

  // Step 4: Select the desired city from dynamic dropdown
  await page.locator('.viewport')
    .getByRole('listitem')
    .filter({ hasText: 'New York (JFK)' })
    .click();

  // Step 5: Wait for visual confirmation (optional)
  await page.waitForTimeout(3000);
});
