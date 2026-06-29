import { test, expect } from '@playwright/test';

test('Student Documents Validation', async ({ page }) => {

  // Login
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', {
    name: 'Enter your username'
  }).waitFor();

  await page.getByRole('textbox', {
    name: 'Enter your username'
  }).fill('admin');

  await page.getByRole('textbox', {
    name: 'Enter your password'
  }).waitFor();

  await page.getByRole('textbox', {
    name: 'Enter your password'
  }).fill('admin123');

  await Promise.all([
    page.waitForLoadState('networkidle'),
    page.getByRole('button', { name: 'Sign In →' }).click()
  ]);

  // Open Student Module
  await page.getByRole('link', {
    name: '🎓 Student'
  }).waitFor();

  await page.getByRole('link', {
    name: '🎓 Student'
  }).click();

  await page.waitForLoadState('networkidle');

  // Open Student
  await page.getByRole('link', {
    name: 'TS Test Student'
  }).waitFor();

  await page.getByRole('link', {
    name: 'TS Test Student'
  }).click();

  await page.waitForLoadState('networkidle');

  // Open Documents
  await page.getByRole('link', {
    name: '📄 Documents'
  }).waitFor();

  await page.getByRole('link', {
    name: '📄 Documents'
  }).click();

  await page.waitForLoadState('networkidle');

  // Verify View button exists
  const viewButton = page.getByRole('link', {
    name: /View/i
  }).first();

  await expect(viewButton).toBeVisible();

  await viewButton.scrollIntoViewIfNeeded();

  // Open document popup
  const popupPromise = page.waitForEvent('popup');

  await viewButton.click();

  const popup = await popupPromise;

  await popup.waitForLoadState();

  // Verify document opened
  await expect(
    popup.locator('img').first()
  ).toBeVisible({
    timeout: 10000
  });

  await popup.close();

  // Verify delete button exists
  const deleteButton = page.getByRole('link', {
    name: /🗑/
  }).first();

  await expect(deleteButton).toBeVisible();

  await deleteButton.scrollIntoViewIfNeeded();

  // Handle delete confirmation dialog
  page.on('dialog', async dialog => {
    console.log('Dialog Message:', dialog.message());
    await dialog.accept();
  });

  // Delete first document
  await deleteButton.click();

  await page.waitForLoadState('networkidle');

  // Optional validation after delete
  // await expect(page.getByText('Document deleted successfully')).toBeVisible();

});