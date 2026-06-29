import { test, expect } from '@playwright/test';

test('Create University', async ({ page }) => {
  test.setTimeout(180000);

  // ============================
  // Content Variables
  // ============================
  const universityOverview = `University Overview

Test University is a premier institution committed to delivering quality education, fostering innovation, and nurturing future leaders. The university offers a diverse range of undergraduate, postgraduate, and doctoral programs across multiple disciplines. With modern infrastructure, experienced faculty, industry-oriented curriculum, and extensive research opportunities, students gain the knowledge and practical skills required to excel in their chosen careers.`;

  const scholarshipDetails = `Scholarship Amount & Details

The university provides various scholarship opportunities to support meritorious and deserving students. Scholarships may be awarded based on academic excellence, entrance examination performance, sports achievements, financial need, or other eligibility criteria. Depending on the scholarship category, students may receive partial to full tuition fee waivers, along with additional financial assistance where applicable.`;

  const placementDetails = `Placements

The university's dedicated placement and career services department works closely with leading recruiters to facilitate employment opportunities for students. Through internships, industry training, skill development programs, mock interviews, and campus recruitment drives, students are prepared for successful careers across various industries. The university consistently attracts reputed national and international companies for recruitment.`;

  // ============================
  // Login
  // ============================
  await page.goto('https://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Sign In →' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // ============================
  // University Module
  // ============================
  await page.getByRole('link', { name: '🏫 University' }).waitFor();
  await page.getByRole('link', { name: '🏫 University' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: '+ Add University' }).waitFor();
  await page.getByRole('link', { name: '+ Add University' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // ============================
  // University Details
  // ============================
  await page.getByRole('textbox', { name: 'e.g. IIT Bombay' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. IIT Bombay' }).fill('Test University');
  await page.waitForTimeout(1000);

  await page.getByPlaceholder('e.g. 5000', { exact: true }).fill('40000');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'https://university.ac.in', exact: true }).fill('https://www.universityname.edu');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'https://university.ac.in/apply' }).fill('https://www.universityname.edu/apply');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'e.g. Mumbai, Maharashtra' }).fill('Noida');
  await page.waitForTimeout(1000);

  await page.locator('select[name="university_type"]').waitFor();
  await page.locator('select[name="university_type"]').selectOption('Government');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'e.g. NAAC A++, NBA, NIRF Top' }).fill('NAAC+');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'e.g. NIRF #42, QS #500, Times #' }).fill('60');
  await page.waitForTimeout(1000);

  await page.getByPlaceholder('e.g. 1500').fill('3000');
  await page.waitForTimeout(1000);

  await page.getByPlaceholder('e.g. 50000').fill('300000');
  await page.waitForTimeout(1000);

  await page.getByPlaceholder('e.g. 300000').fill('499000');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'e.g. IIT, NIT, Research' }).fill('NIT');
  await page.waitForTimeout(1000);

  // ============================
  // Upload Image
  // ============================
  const fileInput = page.locator('input[type="file"]');
  await fileInput.waitFor({ state: 'attached' });
  await fileInput.setInputFiles(
    'C:\\Users\\PrashantKumar\\Pictures\\Screenshots\\Screenshot 2025-03-11 185727.png'
  );
  await page.waitForTimeout(2000);

  // ============================
  // University Overview (Editor 1)
  // ============================
  const overviewEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(0);
  await overviewEditor.waitFor();
  await overviewEditor.click();
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.keyboard.type(universityOverview);
  await page.waitForTimeout(1000);

  // ============================
  // Scholarship Details (Editor 2)
  // ============================
  const scholarshipEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(1);
  await scholarshipEditor.waitFor();
  await scholarshipEditor.click();
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.keyboard.type(scholarshipDetails);
  await page.waitForTimeout(1000);

  // ============================
  // Placements (Editor 3)
  // ============================
  const placementEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(2);
  await placementEditor.waitFor();
  await placementEditor.click();
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');
  await page.keyboard.type(placementDetails);
  await page.waitForTimeout(1000);

  // ============================
  // Create University
  // ============================
  await page.getByRole('button', { name: 'Create University' }).waitFor();
  await expect(page.getByRole('button', { name: 'Create University' })).toBeEnabled();
  await page.getByRole('button', { name: 'Create University' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);

  // ============================
  // Close Dialog (if visible)
  // ============================
  try {
    const closeDialog = page.getByRole('button', { name: 'Close this dialog' });
    const isVisible = await closeDialog.isVisible();
    if (isVisible) {
      await closeDialog.click();
      await page.waitForTimeout(1000);
    }
  } catch {
    // No dialog appeared, continue
  }

  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

  // ============================
  // Search University
  // ============================
  await page.getByRole('textbox', { name: 'Search universities by name,' }).waitFor();
  await page.getByRole('textbox', { name: 'Search universities by name,' }).fill('Test University');
  await page.waitForTimeout(1000);

  await page.getByRole('textbox', { name: 'Search universities by name,' }).fill('');
  await page.waitForTimeout(1000);


// Step 1: Navigate to University Module
await page.getByRole('link', { name: '🏫 University' }).click();
// You're now at: https://setuosuat.easysys.co.uk/universities

// Step 2: Click Delete Icon (🗑) for the university you want to delete
// (nth(2) = 3rd icon because there are View, Edit, Delete icons in order)
await page.getByRole('link', { name: '🗑' }).nth(2).click();

// Step 3: Confirm deletion
await page.getByRole('button', { name: 'Yes, delete it' }).click();

// Step 4: Close success dialog (optional)
await page.getByRole('button', { name: 'Close this dialog' }).click();



// ============================
  // Logout
  // ============================
  await page.getByRole('link', { name: '↶' }).waitFor();
  await page.getByRole('link', { name: '↶' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1000);

});