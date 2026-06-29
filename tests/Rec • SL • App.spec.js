import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');

  await page.getByRole('button', { name: 'Sign In →' }).click();

  await page.waitForLoadState('networkidle');

  await page.getByRole('link', { name: '🎓 Student' }).waitFor();
  await page.getByRole('link', { name: '🎓 Student' }).click();

  await page.getByRole('link', { name: 'TS Test Student' }).waitFor();
  await page.getByRole('link', { name: 'TS Test Student' }).click();

  // ================= RECOMMENDED =================

  await page.getByRole('link', { name: '🌟 Recommended' }).waitFor();
  await page.getByRole('link', { name: '🌟 Recommended' }).click();

  await page.getByRole('button', { name: '+ Add' }).waitFor();
  await page.getByRole('button', { name: '+ Add' }).click();

  await page.getByText('-- Choose a University --').nth(1).click();

  await page.locator('#tomselect-1-opt-2').waitFor();
  await page.locator('#tomselect-1-opt-2').click();

  await page.getByRole('button', { name: '+ Add' }).click();

  // Accept Confirmation Popup
  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  await page.getByRole('link', { name: '✕' }).first().click();

  await page.waitForLoadState('networkidle');

  // Accept Confirmation Popup
  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  await page.getByRole('link', { name: '✕' }).first().click();

  // ================= SHORTLISTED =================

  await page.getByRole('link', { name: '✅ Shortlisted' }).waitFor();
  await page.getByRole('link', { name: '✅ Shortlisted' }).click();

  await page.getByRole('button', { name: '+ Add' }).waitFor();
  await page.getByRole('button', { name: '+ Add' }).click();

  await page.locator('div')
    .filter({ hasText: /^-- Choose a University --$/ })
    .nth(1)
    .click();

  await page.locator('#tomselect-1-opt-6').waitFor();
  await page.locator('#tomselect-1-opt-6').click();

  await page.getByRole('button', { name: '+ Add' }).click();

  // Accept Confirmation Popup
  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  await page.getByRole('link', { name: '✕' }).nth(5).click();

  await page.waitForLoadState('networkidle');

  // ================= APPLIED =================

  await page.getByRole('link', { name: '🚀 Applied' }).waitFor();
  await page.getByRole('link', { name: '🚀 Applied' }).click();

  await page.locator('form')
    .filter({ hasText: 'Select University -- Choose a' })
    .getByRole('button')
    .click();

  await page.locator('div')
    .filter({ hasText: /^-- Choose a University --$/ })
    .nth(1)
    .click();

  await page.locator('#tomselect-1-opt-7').waitFor();
  await page.locator('#tomselect-1-opt-7').click();

  await page.locator('input[name="applied_date"]')
    .fill('1997-02-01');

  await page.locator('form')
    .filter({ hasText: 'Select University -- Choose a' })
    .getByRole('button')
    .click();

  await page.getByRole('combobox').nth(2)
    .selectOption('Application Under Review');

  await page.getByRole('textbox').nth(1)
    .fill('1998-02-02');

  await page.getByRole('textbox', {
    name: 'e.g. Received confirmation'
  }).first().fill('This is the test notes');

  await page.getByRole('button', { name: '+ Add' }).nth(1).click();

  await page.getByRole('combobox').nth(2)
    .selectOption('Offer Letter Received');

  await page.getByRole('textbox').nth(1)
    .fill('4100-09-04');

  await page.getByRole('textbox', {
    name: 'e.g. Received confirmation'
  }).first().fill('test notes');

  await page.getByRole('button', { name: '+ Add' }).nth(1).click();

  // Accept Confirmation Popup
  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  await page.getByRole('link', { name: '✕' }).first().click();

  await page.waitForLoadState('networkidle');

  // Accept Confirmation Popup
  page.once('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });

  await page.getByRole('link', { name: '✕' }).first().click();

});

