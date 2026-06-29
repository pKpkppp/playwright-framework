const { test, expect } = require('@playwright/test');

test('Verify Excel file upload validation', async ({ page }) => {

  await page.goto('https://setuosuat.easysys.co.uk/login');

  // Login
  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');

  await page.getByRole('button', { name: 'Sign In →' }).click();

  // Navigate to Student
  await page.getByRole('link', { name: '🎓 Student' }).waitFor();
  await page.getByRole('link', { name: '🎓 Student' }).click();

  await page.getByRole('link', { name: 'TS Test Student' }).waitFor();
  await page.getByRole('link', { name: 'TS Test Student' }).click();

  await page.getByRole('link', { name: '🏫 Education' }).waitFor();
  await page.getByRole('link', { name: '🏫 Education' }).click();

  await page.getByRole('link', { name: '📋 Exams' }).waitFor();
  await page.getByRole('link', { name: '📋 Exams' }).click();

  await page.getByRole('link', { name: '🌟 Preferences' }).waitFor();
  await page.getByRole('link', { name: '🌟 Preferences' }).click();

  await page.getByRole('link', { name: '🌟 Recommended' }).waitFor();
  await page.getByRole('link', { name: '🌟 Recommended' }).click();

  await page.getByText('✉ teststudent3455@gmaill.com').waitFor();
  await page.getByText('✉ teststudent3455@gmaill.com').click();

  // Open Documents
  await page.getByRole('link', { name: '📄 Documents' }).waitFor();
  await page.getByRole('link', { name: '📄 Documents' }).click();

  // Select Document Type
  await page.getByRole('combobox').waitFor();
  await page.getByRole('combobox').selectOption('Aadhar Card');

  const fileInput = page.locator('input[type="file"]');

  await fileInput.waitFor();

  // Upload Valid PDF File
  await fileInput.setInputFiles(
    'C:/Users/PrashantKumar/Downloads/SYE EDUTECH-MOU_compressed.pdf'
  );

  await page.getByRole('button', { name: '📄 Upload Document' }).click();

  await page.waitForLoadState('networkidle');

  // Attempt to Upload Invalid Excel File
  await page.getByRole('combobox').selectOption('Aadhar Card');

  await fileInput.setInputFiles(
    'C:/Users/PrashantKumar/Downloads/SG Agents 1.xlsx'
  );

  await page.getByRole('button', { name: '📄 Upload Document' }).click();

  // Verify Validation Message
  await expect(
    page.getByText('PDF, JPG, PNG, DOC. Max 10MB.')
  ).toBeVisible();

  console.log(
    'Excel file upload rejected successfully. Validation message displayed.'
  );

  // Back
  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();

});

