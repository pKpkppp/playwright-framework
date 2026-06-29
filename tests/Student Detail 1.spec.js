import { test, expect } from '@playwright/test';

test('Student Documents, Recommended, Shortlisted & Applied Flow', async ({ page }) => {

  // ================= DIALOG HANDLER =================
  page.on('dialog', async dialog => {
    console.log(`Dialog: ${dialog.message()}`);
    await dialog.dismiss();
  });

  // ================= LOGIN =================
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' })
    .fill('admin');

  await page.getByRole('textbox', { name: 'Enter your password' })
    .fill('admin123');

  await Promise.all([
    page.waitForURL('**/dashboard**'),
    page.getByRole('button', { name: 'Sign In →' }).click()
  ]);

  // ================= STUDENT =================
  await page.getByRole('link', { name: '🎓 Student' }).click();

  const studentLink = page.getByRole('link', { name: 'TS Test Student' });
  await expect(studentLink).toBeVisible();
  await studentLink.click();

  // ================= STUDENT INFORMATION =================
  const studentInfoTab = page.getByRole('link', {
    name: '👤 Student Information'
  });

  await expect(studentInfoTab).toBeVisible();
  await studentInfoTab.click();

  // ================= DOCUMENTS =================
  const documentsTab = page.getByRole('link', {
    name: '📄 Documents'
  });

  await expect(documentsTab).toBeVisible();
  await documentsTab.click();

  // ================= RECOMMENDED =================
  const recommendedTab = page.getByRole('link', {
    name: '🌟 Recommended'
  });

  await expect(recommendedTab).toBeVisible();
  await recommendedTab.click();

  // Add University
  await page.getByText('-- Choose a University --').nth(1).click();

  const university1 = page.locator('#tomselect-1-opt-2');
  await expect(university1).toBeVisible();
  await university1.click();

  await page.getByRole('button', { name: '+ Add' }).click();

  // ================= REMOVE UNIVERSITIES =================
  const deleteButtons = page.getByRole('link', { name: '✕' });

  const totalDeletes = await deleteButtons.count();

  for (let i = totalDeletes - 1; i >= 0; i--) {
    const btn = deleteButtons.nth(i);

    if (await btn.isVisible()) {
      await btn.click();
    }
  }

  // ================= SHORTLISTED =================
  const shortlistedTab = page.getByRole('link', {
    name: '✅ Shortlisted'
  });

  await expect(shortlistedTab).toBeVisible();
  await shortlistedTab.click();

  // Add University
  await page.locator('div')
    .filter({ hasText: /^-- Choose a University --$/ })
    .nth(1)
    .click();

  const university2 = page.locator('#tomselect-1-opt-10');
  await expect(university2).toBeVisible();
  await university2.click();

  await page.getByRole('button', { name: '+ Add' }).click();



  // ================= APPLIED =================
  const appliedTab = page.getByRole('link', {
    name: '🚀 Applied'
  });

  await expect(appliedTab).toBeVisible();
  await appliedTab.click();

  // Select University
  await page.getByText('-- Choose a University --').nth(1).click();

  const university4 = page.locator('#tomselect-1-opt-8');
  await expect(university4).toBeVisible();
  await university4.click();

  // Applied Date
  const appliedDate = page.locator('input[name="applied_date"]');

  await expect(appliedDate).toBeVisible();

  // Use valid date format
  await appliedDate.fill('2025-08-08');

  // Add Application
  const addApplicationBtn = page
    .locator('form')
    .filter({ hasText: 'Select University -- Choose a' })
    .getByRole('button');

  await expect(addApplicationBtn).toBeVisible();
  await addApplicationBtn.click();

  // Remove Application Entry
  const removeAppliedBtn = page.getByRole('link', {
    name: '✕'
  }).nth(1);

  if (await removeAppliedBtn.isVisible()) {
    await removeAppliedBtn.click();
  }

  // ================= BACK =================
  const backBtn = page.getByRole('link', {
    name: '← Back'
  });

  await expect(backBtn).toBeVisible();
  await backBtn.click();
});