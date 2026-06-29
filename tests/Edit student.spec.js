import { test, expect } from '@playwright/test';

test('Edit Student Name', async ({ page }) => {

  // Login
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', {
    name: 'Enter your username'
  }).fill('admin');

  await page.getByRole('textbox', {
    name: 'Enter your password'
  }).fill('admin123');

  await Promise.all([
    page.waitForLoadState('networkidle'),
    page.getByRole('button', { name: 'Sign In →' }).click()
  ]);

  // Open Student Module
  await page.getByRole('link', { name: '🎓 Student' }).click();

  await page.waitForLoadState('networkidle');

  // Open second student for editing
  const editButton = page.getByRole('link', { name: 'Edit' }).nth(1);

  await expect(editButton).toBeVisible();
  await editButton.click();

  const updatedFirstName = 'Test edit double edit student';
  const updatedLastName = 'Student edit';
  const updatedFullName = `${updatedFirstName} ${updatedLastName}`;

  // Wait for form fields
  const firstNameField = page.getByRole('textbox', {
    name: 'e.g. John'
  });

  const lastNameField = page.getByRole('textbox', {
    name: 'e.g. Doe'
  });

  const fullNameField = page.getByRole('textbox', {
    name: 'e.g. Rahul Kumar Sharma'
  });

  if (await firstNameField.isVisible({ timeout: 5000 }).catch(() => false)) {
    await expect(lastNameField).toBeVisible();

    // Update names
    await firstNameField.fill(updatedFirstName);
    await lastNameField.fill(updatedLastName);

    // Save changes
    await page.getByRole('button', {
      name: 'Save Changes'
    }).click();
  } else {
    await expect(fullNameField).toBeVisible();
    await fullNameField.fill(updatedFullName);

    await page.getByRole('button', {
      name: 'Save Basic Details'
    }).click();
  }

  // Wait for success popup/message if available
  const gotItButton = page.getByRole('button', {
    name: 'Got it'
  });

  if (await gotItButton.isVisible({ timeout: 5000 }).catch(() => false)) {
    await gotItButton.click();
  }

  await expect(page.getByText(updatedFullName).first()).toBeVisible({
    timeout: 10000
  });

  // Wait for student details page
  await page.waitForLoadState('networkidle');

  // Back to list
  const backButton = page.getByRole('link', {
    name: '← Back'
  });

  await expect(backButton).toBeVisible();
  await backButton.click();

  await page.waitForLoadState('networkidle');
});