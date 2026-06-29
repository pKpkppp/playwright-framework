import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(180000);

  // =========================
  // Login
  // =========================
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');

  await page.getByRole('button', { name: 'Sign In →' }).waitFor();
  await page.getByRole('button', { name: 'Sign In →' }).click();

  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');

  // =========================
  // Exam Section
  // =========================
  await page.getByRole('link', { name: '📝 Exam' }).waitFor();
  await page.getByRole('link', { name: '📝 Exam' }).click();

  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');

  // =========================
  // Edit Exam
  // =========================
  await page.getByRole('link', { name: 'Edit' }).first().waitFor();
  await page.getByRole('link', { name: 'Edit' }).first().click();

  await page.waitForLoadState('domcontentloaded');

  // Edit Exam Name
  await page.locator('input[name="exam_name"]').waitFor();
  await page.locator('input[name="exam_name"]').triple_click;
  await page.locator('input[name="exam_name"]').fill('JEE Main Edited');

  // Edit Exam Description (Editor 1)
  const overviewEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(0);
  await overviewEditor.waitFor();
  await overviewEditor.click();
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.keyboard.type(
    'JEE Main is a national level entrance examination conducted by the National Testing Agency (NTA) for admission to B.Tech, B.Arch, and B.Planning programs at NITs, IIITs, and other Centrally Funded Technical Institutions (CFTIs) across India.'
  );

  // Save Exam Changes
  await page.getByRole('button', { name: 'Save Changes' }).waitFor();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');

  // =========================
  // Test Description Tab
  // =========================
  await page.getByRole('link', { name: '📝 Test Description' }).waitFor();
  await page.getByRole('link', { name: '📝 Test Description' }).click();

  await page.waitForLoadState('domcontentloaded');

  const testDescEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await testDescEditor.waitFor();
  await testDescEditor.click();
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.keyboard.type(
    'JEE Main is a national level entrance examination conducted by NTA. It is one of the most competitive engineering entrance exams in India with over 10 lakh candidates appearing every year.'
  );

  await page.getByRole('button', { name: '💾 Save Description' }).waitFor();
  await page.getByRole('button', { name: '💾 Save Description' }).click();

  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');

  // =========================
  // Back to Exam List
  // =========================
  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();

  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');

  // =========================
  // Pause / Deactivate Exam
  // =========================
  await page.getByRole('link', { name: '⏸' }).first().waitFor();
  await page.getByRole('link', { name: '⏸' }).first().click();

  await page.waitForTimeout(1000);

  // =========================
  // View Exam
  // =========================
  await page.getByRole('link', { name: 'View' }).first().waitFor();
  await page.getByRole('link', { name: 'View' }).first().click();

  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');

  // =========================
  // Test Description Tab
  // =========================
  await page.getByRole('link', { name: '📝 Test Description' }).waitFor();
  await page.getByRole('link', { name: '📝 Test Description' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // Eligibility Tab
  // =========================
  await page.getByRole('link', { name: '✅ Eligibility' }).waitFor();
  await page.getByRole('link', { name: '✅ Eligibility' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // Syllabus Tab
  // =========================
  await page.getByRole('link', { name: '📚 Syllabus' }).waitFor();
  await page.getByRole('link', { name: '📚 Syllabus' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // Exam Pattern Tab
  // =========================
  await page.getByRole('link', { name: '📋 Exam Pattern' }).waitFor();
  await page.getByRole('link', { name: '📋 Exam Pattern' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // How to Prepare Tab
  // =========================
  await page.getByRole('link', { name: '📖 How to Prepare' }).waitFor();
  await page.getByRole('link', { name: '📖 How to Prepare' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // Admit Card Tab
  // =========================
  await page.getByRole('link', { name: '📄 Admit Card' }).waitFor();
  await page.getByRole('link', { name: '📄 Admit Card' }).click();

  await page.waitForLoadState('domcontentloaded');

  const admitCardEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await admitCardEditor.waitFor();
  await admitCardEditor.click();
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.keyboard.type(
    'Visit the official NTA website at jeemain.nta.nic.in to download the admit card. Enter your application number and date of birth to login. Download and print the admit card and carry it to the exam centre along with a valid photo ID proof.'
  );

  await page.waitForTimeout(500);

  // =========================
  // How to Prepare Tab
  // =========================
  await page.getByRole('link', { name: '📖 How to Prepare' }).waitFor();
  await page.getByRole('link', { name: '📖 How to Prepare' }).click();

  await page.waitForLoadState('domcontentloaded');

  // Back to Exam List
  // =========================
  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();

  await page.waitForLoadState('domcontentloaded');

  await page.getByRole('link', { name: '🗑' }).first().click();
  await page.getByRole('button', { name: 'Yes, delete it' }).click();
  await page.getByRole('button', { name: 'Close this dialog' }).click();  


});