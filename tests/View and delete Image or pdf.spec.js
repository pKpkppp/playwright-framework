import { test, expect } from '@playwright/test';

test('View and Delete Document', async ({ page }) => {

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
    page.getByRole('button', {
      name: 'Sign In →'
    }).click()
  ]);

  // Student Module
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
    name: '👁 View'
  }).first();

  await expect(viewButton).toBeVisible();

  await viewButton.scrollIntoViewIfNeeded();

  // Open document popup
  const popupPromise = page.waitForEvent('popup');

  await viewButton.click();

  const popup = await popupPromise;

  await popup.waitForLoadState();

  // Verify image opened
  await expect(
    popup.locator('img').first()
  ).toBeVisible({
    timeout: 10000
  });

  // Close popup
  await popup.close();

  // Delete Document
  const deleteButton = page.getByRole('link', {
    name: '🗑'
  }).first();

  await expect(deleteButton).toBeVisible();

  await deleteButton.scrollIntoViewIfNeeded();

  // Handle browser confirmation dialog
  await Promise.all([
    page.waitForEvent('dialog').then(async dialog => {
      console.log('Dialog Message:', dialog.message());

      expect(dialog.message()).toContain('Delete this document');

      await dialog.accept(); // Click OK
    }),
    deleteButton.click()
  ]);

  // Wait for delete operation to complete
  await page.waitForLoadState('networkidle');

  // Optional success message validation
  // await expect(page.getByText(/deleted successfully/i)).toBeVisible();

}); 