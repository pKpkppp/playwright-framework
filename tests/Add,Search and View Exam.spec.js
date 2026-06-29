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

  // =========================
  // Exam Section
  // =========================
  await page.getByRole('link', { name: '📝 Exam' }).waitFor();
  await page.getByRole('link', { name: '📝 Exam' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // Add Exam
  // =========================
  await page.getByRole('link', { name: '+ Add Exam' }).waitFor();
  await page.getByRole('link', { name: '+ Add Exam' }).click();

  await page.waitForLoadState('domcontentloaded');

  // Exam Name
  await page.getByRole('textbox', { name: 'e.g. JEE Main, NEET, CAT' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. JEE Main, NEET, CAT' }).fill('JEE Main');

  // Exam Category
  await page.getByRole('textbox', { name: 'e.g. Engineering, Medical, MBA' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. Engineering, Medical, MBA' }).fill('Engineering');

  // Exam Level
  await page.locator('select[name="exam_level"]').waitFor();
  await page.locator('select[name="exam_level"]').selectOption('National Level');

  // Exam Logo/Banner Upload
// ✅ NEW - Correct element + full absolute path
const examBannerInput = page.locator('input[type="file"]');
await examBannerInput.waitFor({ state: 'attached' });
await examBannerInput.setInputFiles(
  'C:\\Users\\PrashantKumar\\Pictures\\Screenshots\\Screenshot 2025-04-16 134818.png'
);
// =========================
  // Exam Description (Editor 1)
  // =========================
  const overviewEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(0);
  await overviewEditor.waitFor();
  await overviewEditor.click();
  await page.keyboard.type(
    'JEE Main is a national level entrance examination conducted by the National Testing Agency (NTA) for admission to B.Tech, B.Arch, and B.Planning programs at NITs, IIITs, and other Centrally Funded Technical Institutions (CFTIs) across India.'
  );

  // =========================
  // Eligibility (Editor 2)
  // =========================
  const eligibilityEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(1);
  await eligibilityEditor.waitFor();
  await eligibilityEditor.click();
  await page.keyboard.type(
    'Candidates must have passed Class 12 or equivalent examination with Physics, Chemistry, and Mathematics as compulsory subjects. Minimum 75% marks in Class 12 (65% for SC/ST candidates) is required. Age limit: Candidates born on or after October 1, 1999 are eligible.'
  );

  // =========================
  // Exam Pattern (Editor 3)
  // =========================
  const patternEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(2);
  await patternEditor.waitFor();
  await patternEditor.click();
  await page.keyboard.type(
    'The exam consists of 3 sections: Physics, Chemistry, and Mathematics. Total 90 questions with 300 marks. Each correct answer carries 4 marks and each wrong answer has a penalty of 1 mark. The exam is conducted in Computer Based Test (CBT) mode with a duration of 3 hours.'
  );

  // =========================
  // Important Dates (Editor 4)
  // =========================
  const datesEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(3);
  await datesEditor.waitFor();
  await datesEditor.click();
  await page.keyboard.type(
    'Application Start Date: November 2024. Last Date to Apply: December 2024. Admit Card Release: January 2025. Exam Date Session 1: January 2025. Exam Date Session 2: April 2025. Result Declaration: February and May 2025.'
  );

  // =========================
  // Syllabus (Editor 5)
  // =========================
  const syllabusEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(4);
  await syllabusEditor.waitFor();
  await syllabusEditor.click();
  await page.keyboard.type(
    'Physics: Mechanics, Thermodynamics, Electrostatics, Optics, Modern Physics. Chemistry: Physical Chemistry, Organic Chemistry, Inorganic Chemistry. Mathematics: Algebra, Calculus, Coordinate Geometry, Trigonometry, Statistics and Probability.'
  );

  // =========================
  // How to Apply (Editor 6)
  // =========================
  const applyEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).nth(5);
  await applyEditor.waitFor();
  await applyEditor.click();
  await page.keyboard.type(
    'Visit the official NTA website at jeemain.nta.nic.in. Register using a valid email ID and mobile number. Fill in personal, academic, and contact details. Upload scanned photograph and signature. Pay the application fee online. Download and save the confirmation page.'
  );

  // =========================
  // Submit Add Exam
  // =========================
  await page.getByRole('button', { name: 'Add Exam' }).waitFor();
  await page.getByRole('button', { name: 'Add Exam' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // =========================
  // Search and Open Exam
  // =========================
  await page.getByRole('textbox', { name: 'Search exams by name…' }).waitFor();
  await page.getByRole('textbox', { name: 'Search exams by name…' }).fill('JEE Main');

  await page.waitForTimeout(1000);

  await page.getByRole('link', { name: 'View' }).first().waitFor();
  await page.getByRole('link', { name: 'View' }).first().click();

  await page.waitForLoadState('domcontentloaded');
  await page.waitForLoadState('networkidle');

  // =========================
  // Preparation Tips
  // =========================
  await page.getByRole('link', { name: '💡 Preparation Tips' }).waitFor();
  await page.getByRole('link', { name: '💡 Preparation Tips' }).click();

  await page.waitForLoadState('domcontentloaded');

  // Click inside the editor text area
  const tipsEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await tipsEditor.waitFor();
  await tipsEditor.click();

  // Clear any existing content first
  await page.keyboard.press('Control+a');
  await page.keyboard.press('Backspace');

  // Type preparation tips content
  await page.keyboard.type(
    'Start with NCERT books for Physics, Chemistry, and Mathematics as they form the base of JEE Main syllabus.'
  );

  await page.keyboard.press('Enter');

  await page.keyboard.type(
    'Practice previous year question papers regularly and take full-length mock tests to build speed and accuracy.'
  );

  await page.keyboard.press('Enter');

  await page.keyboard.type(
    'Create a realistic study timetable and dedicate at least 6 to 8 hours daily for focused preparation.'
  );

  await page.keyboard.press('Enter');

  await page.keyboard.type(
    'Revise important formulas and concepts every week and maintain a dedicated revision notebook for quick reference.'
  );

  await page.keyboard.press('Enter');

  await page.keyboard.type(
    'Focus on weak topics by analyzing mock test performance and spend extra time strengthening those areas before the exam.'
  );

  // Save Tips
  await page.getByRole('button', { name: '💾 Save Tips' }).waitFor();
  await page.getByRole('button', { name: '💾 Save Tips' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // Back to Exam List
  // =========================
  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();

  await page.waitForLoadState('domcontentloaded');
  

  

});