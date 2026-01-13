import { test, expect } from '@playwright/test';

test('Create Lead with Basic Information', async ({ page }) => {
  test.setTimeout(120000); // 2 minutes timeout

  // Step 1: Go to login page
  await page.goto('https://b2b.easysys.co.uk/', { waitUntil: 'domcontentloaded' });

  // Step 2: Login
  await page.getByPlaceholder('Email').fill('test567@gmail.com');
  await page.getByPlaceholder('Password').fill('Pratest567@');
  await page.click('button[type="submit"]');
  await page.waitForLoadState('networkidle');
  console.log('✅ Logged in successfully');

  // Step 3: Navigate to Leads section
  await page.waitForSelector('text=Leads', { timeout: 30000 });
  await page.click('text=Leads');
  await page.waitForTimeout(2000);
  console.log('✅ Navigated to Leads section');

  // Step 4: Click on "Create Lead" button
  await page.waitForSelector('text=Create Lead', { timeout: 30000 });
  await page.click('text=Create Lead');
  await page.waitForTimeout(3000);
  console.log('✅ Opened Create Lead form');

  // Step 5: Detect if form is inside iframe or modal
  let formContext = page;
  for (const frame of page.frames()) {
    try {
      const formExists = await frame.locator('form').count();
      if (formExists > 0) {
        formContext = frame;
        console.log('🧭 Found form inside iframe');
        break;
      }
    } catch {
      // Ignore inaccessible frames
    }
  }

  // Step 6: Wait for form visibility
  await formContext.waitForSelector('form', { state: 'visible', timeout: 30000 });
  console.log('✅ Form is visible');

  // Step 7: Fill in form fields using reliable data-testid selectors
  const nameField = formContext.locator('input[data-testid="input-name"]');
  const emailField = formContext.locator('input[data-testid="input-email"]');
  const phoneField = formContext.locator('input[data-testid="input-phone"]');
  const altPhoneField = formContext.locator('input[data-testid="input-alternate-phone"]');

  // Ensure all fields are visible before filling
  await nameField.scrollIntoViewIfNeeded();
  await expect(nameField).toBeVisible({ timeout: 20000 });

  console.log('✏️ Filling basic lead information...');

  // Fill each field with short pauses for stability
  await nameField.fill('Playwright Lead');
  await page.waitForTimeout(800);

  await emailField.fill('Playwright@example.com');
  await page.waitForTimeout(800);

  await phoneField.fill('986783210');
  await page.waitForTimeout(800);

  await altPhoneField.fill('8556432109');
  await page.waitForTimeout(1000);

  console.log('✅ All lead details filled successfully');

  // Step 8: Scroll container to bring Create button into view
  const scrollContainer = formContext.locator('div[style*="overflow-y: auto"]');
  await scrollContainer.evaluate(el => el.scrollBy(0, el.scrollHeight));
  await page.waitForTimeout(1000);

  // Step 9: Click on "Create Lead" button
  const createLeadButton = formContext.locator('button[data-testid="button-create"]');
  await createLeadButton.scrollIntoViewIfNeeded();
  await expect(createLeadButton).toBeVisible({ timeout: 20000 });
  await createLeadButton.click({ force: true });
  console.log('📩 Clicked Create Lead button');

  // Step 10: Wait for confirmation or success message
  const successMessage = page.locator('text=Lead created successfully');
  await expect(successMessage).toBeVisible({ timeout: 30000 });
  console.log('🎯 Lead created successfully!');
});
