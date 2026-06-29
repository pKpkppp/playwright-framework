import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(180000);

  // =========================
  // Login
  // =========================
  await page.goto('http://setuosuat.easysys.co.uk/login');

  await page.getByRole('textbox', { name: 'Enter your username' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your username' }).fill('admin');

  await page.getByRole('textbox', { name: 'Enter your password' }).waitFor();
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('admin123');

  await page.getByRole('button', { name: 'Sign In →' }).waitFor();
  await page.getByRole('button', { name: 'Sign In →' }).click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // University
  // =========================
  await page.getByRole('link', { name: '🏫 University' }).waitFor();
  await page.getByRole('link', { name: '🏫 University' }).click();

  await page.getByRole('link', { name: 'View' }).first().waitFor();
  await page.getByRole('link', { name: 'View' }).first().click();

  await page.waitForLoadState('domcontentloaded');

  // =========================
  // Reviews
  // =========================
  await page.getByRole('link', { name: '⭐ Reviews' }).waitFor();
  await page.getByRole('link', { name: '⭐ Reviews' }).click();

  await page.getByRole('link', { name: '+ Add Review' }).waitFor();
  await page.getByRole('link', { name: '+ Add Review' }).click();

  await page.getByRole('combobox').waitFor();
  await page.getByRole('combobox').selectOption('14');

  await page.getByText('⭐').nth(2).waitFor();
  await page.getByText('⭐').nth(2).click();

  await page.getByRole('textbox', { name: 'Write an honest review about' }).waitFor();
  await page.getByRole('textbox', { name: 'Write an honest review about' }).fill(
    'Test University offers a highly professional academic environment with well-structured courses and experienced faculty members. The campus infrastructure is modern, with fully equipped labs, smart classrooms, and a well-stocked central library. The placement cell is very active and has strong industry connections, ensuring good career opportunities for students.'
  );

  await page.getByRole('button', { name: 'Submit Review' }).waitFor();
  await page.getByRole('button', { name: 'Submit Review' }).click();

  await page.getByRole('link', { name: '+ Add Review' }).waitFor();

  // =========================
  // Gallery - Video Upload
  // =========================
  await page.getByRole('link', { name: '📷 Gallery' }).waitFor();
  await page.getByRole('link', { name: '📷 Gallery' }).click();

  await page.getByRole('link', { name: '+ Add Media' }).waitFor();
  await page.getByRole('link', { name: '+ Add Media' }).click();

  await page.getByRole('button', { name: '🎥 Video' }).waitFor();
  await page.getByRole('button', { name: '🎥 Video' }).click();

  await page.getByRole('radio', { name: '🌎 YouTube / Vimeo' }).waitFor();
  await page.getByRole('radio', { name: '🌎 YouTube / Vimeo' }).check();

  await page.getByRole('textbox', { name: 'https://www.youtube.com/watch?v=' }).waitFor();
  await page.getByRole('textbox', { name: 'https://www.youtube.com/watch?v=' }).fill(
    'https://youtu.be/4zt6EMUewEE?si=CCVsVhazDAfUAFCn'
  );

  await page.getByRole('button', { name: '💾 Save Video' }).waitFor();
  await page.getByRole('button', { name: '💾 Save Video' }).click();

  await page.getByRole('link', { name: '+ Add Media' }).waitFor();

  // =========================
  // Gallery - Photo Upload
  // =========================
  // Gallery - Photo Upload  ✅ FIXED
// Course Banner Upload

const bannerInput = page.locator('input[type="file"]');
await bannerInput.waitFor({ state: 'attached' });
await bannerInput.setInputFiles(
  'C:\\Users\\PrashantKumar\\Pictures\\Screenshots\\Screenshot 2025-04-02 120349.png'
);
// =========================

await page.getByRole('link', { name: '+ Add Media' }).waitFor();
await page.getByRole('link', { name: '+ Add Media' }).click();
await page.waitForTimeout(1500);



// Click Photo tab to ensure it's active

await page.getByRole('button', { name: '📷 Photo' }).waitFor();
await page.getByRole('button', { name: '📷 Photo' }).click();
await page.waitForTimeout(500);



// ✅ Use exact input ID for photo (not generic input[type="file"])

await page.locator('#gallery_file').waitFor({ state: 'attached' });
await page.locator('#gallery_file').setInputFiles(
'C:/Users/PrashantKumar/Pictures/Screenshots/Screenshot 2025-03-24 132720.png'
);
await page.waitForTimeout(1000);
await page.getByRole('button', { name: '💾 Upload Photo' }).waitFor();
await page.getByRole('button', { name: '💾 Upload Photo' }).click();
await page.waitForTimeout(3000);

  // =========================
  // Courses
  // =========================
  await page.getByRole('link', { name: '🏫 Courses' }).waitFor();
  await page.getByRole('link', { name: '🏫 Courses' }).click();

  await page.getByRole('link', { name: '+ Add Course' }).waitFor();
  await page.getByRole('link', { name: '+ Add Course' }).click();

  await page.getByRole('textbox', { name: 'e.g. B.Tech Computer Science' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. B.Tech Computer Science' }).fill(
    'B.Tech Computer Science and Engineering'
  );

  await page.getByRole('textbox', { name: 'e.g. Engineering, Science' }).waitFor();
  await page.getByRole('textbox', { name: 'e.g. Engineering, Science' }).fill('Engineering');

  await page.locator('select[name="course_type"]').waitFor();
  await page.locator('select[name="course_type"]').selectOption('UG');

  await page.getByPlaceholder('e.g. 150000').waitFor();
  await page.getByPlaceholder('e.g. 150000').fill('4000');

  await page.getByRole('combobox', { name: 'Select entrance exams…' }).waitFor();
  await page.getByRole('combobox', { name: 'Select entrance exams…' }).click();
  await page.locator('#required_exams_sel-opt-1').waitFor();
  await page.locator('#required_exams_sel-opt-1').click();
  await page.waitForTimeout(500);

  





  // Course Description
  const courseEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await courseEditor.waitFor();
  await courseEditor.click();
  await page.keyboard.type(
    'This course provides strong fundamentals in programming, data structures, algorithms, AI, cloud computing, software engineering, and industry-oriented projects. Students gain hands-on experience through internships, live projects, and hackathons, preparing them for top tech companies and higher studies.'
  );

  await page.getByRole('button', { name: 'Add Course' }).waitFor();
  await page.getByRole('button', { name: 'Add Course' }).click();

  await page.getByRole('link', { name: '+ Add Course' }).waitFor();

  // =========================
  // Cut Off
  // =========================
  await page.getByRole('link', { name: '✂ Cut Off' }).waitFor();
  await page.getByRole('link', { name: '✂ Cut Off' }).click();

  const cutOffEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await cutOffEditor.waitFor();
  await cutOffEditor.click();
  await page.keyboard.type(
    'General Category: 85% and above in 10+2. OBC Category: 80% and above. SC/ST Category: 75% and above. JEE Main score of 70 percentile or above required for all categories.'
  );

  await page.getByRole('button', { name: '💾 Save Cut Off' }).waitFor();
  await page.getByRole('button', { name: '💾 Save Cut Off' }).click();

  await page.waitForTimeout(1500);

  // =========================
  // Campus
  // =========================
  await page.getByRole('link', { name: '🏛 Campus' }).waitFor();
  await page.getByRole('link', { name: '🏛 Campus' }).click();

  const campusEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await campusEditor.waitFor();
  await campusEditor.click();
  await page.keyboard.type(
    'The campus spans over 50 acres with state-of-the-art facilities including smart classrooms, advanced research labs, a central library with over 50,000 books, sports complex, student hostels, cafeteria, and 24/7 Wi-Fi connectivity throughout the campus.'
  );

  await page.getByRole('button', { name: '💾 Save Campus' }).waitFor();
  await page.getByRole('button', { name: '💾 Save Campus' }).click();

  await page.waitForTimeout(1500);

  // =========================
  // News
  // =========================
  await page.getByRole('link', { name: '📰 News' }).waitFor();
  await page.getByRole('link', { name: '📰 News' }).click();

  const newsEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await newsEditor.waitFor();
  await newsEditor.click();
  await page.keyboard.type(
    'Test University has been ranked among the top 50 engineering institutions in the country. The university recently signed MoUs with leading tech companies for student internships and placements. A new Centre of Excellence in Artificial Intelligence and Data Science has been inaugurated this year.'
  );

  await page.getByRole('button', { name: '💾 Save News' }).waitFor();
  await page.getByRole('button', { name: '💾 Save News' }).click();

  await page.waitForTimeout(1500);

  // =========================
  // Average Package
  // =========================
  await page.getByRole('link', { name: '💰 Avg Package' }).waitFor();
  await page.getByRole('link', { name: '💰 Avg Package' }).click();

  const packageEditor = page.getByRole('textbox', { name: 'Editor editing area: main.' }).first();
  await packageEditor.waitFor();
  await packageEditor.click();
  await page.keyboard.type(
    'The average placement package for B.Tech graduates is ₹6.5 LPA. The highest package offered is ₹24 LPA by top MNC companies. Over 85% of eligible students were placed in the last academic year through on-campus recruitment drives.'
  );

  await page.getByRole('button', { name: '💾 Save Package Info' }).waitFor();
  await page.getByRole('button', { name: '💾 Save Package Info' }).click();

  await page.waitForTimeout(1500);

await page.getByRole('link', { name: '🔗 Bitly Links' }).click();
await page.getByRole('link', { name: '+ Add Bitly Link' }).click();
await page.getByText('Add Bitly Link Add a Bitly short link for Test University ← Back Link Label * A').click();
await page.getByText('A short, descriptive name for').click();
await page.getByRole('textbox', { name: 'e.g. Admission Form' }).click();
await page.getByRole('textbox', { name: 'e.g. Admission Form' }).fill('Test University Admission Form 2025');
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).click();
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).click();
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).fill('https://bit.ly/test-university-admission-2025');
await page.getByRole('button', { name: '🔗 Add Bitly Link' }).click();
await page.getByRole('link', { name: '+ Add Bitly Link' }).click();
await page.getByRole('textbox', { name: 'e.g. Admission Form' }).click({
    modifiers: ['ControlOrMeta']
  });
await page.getByRole('textbox', { name: 'e.g. Admission Form' }).fill('Test University Official Website');
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).click();
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).click();
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).click({
    modifiers: ['ControlOrMeta']
  });
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).fill('');
await page.getByRole('button', { name: '🔗 Add Bitly Link' }).click();
await page.getByRole('button', { name: '🔗 Add Bitly Link' }).click();
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).fill('');
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).click();
await page.getByRole('textbox', { name: 'https://bit.ly/xxxxxxx' }).fill('https://bit.ly/test-university-official-site');
await page.getByRole('button', { name: '🔗 Add Bitly Link' }).click();
const page1Promise = page.waitForEvent('popup');
  await page.locator('div').filter({ hasText: 'Test University 🏫 Government' }).nth(1).click();
  const page1 = await page1Promise;
await page.getByRole('link', { name: '← Back' }).click();




  // =========================
  // Back to University List
  // =========================
  await page.getByRole('link', { name: '← Back' }).waitFor();
  await page.getByRole('link', { name: '← Back' }).click();

  await page.getByRole('link', { name: 'View' }).first().waitFor();
  await page.getByRole('link', { name: 'View' }).first().click();

  await page.waitForLoadState('domcontentloaded');
});