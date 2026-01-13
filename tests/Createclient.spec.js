const { test, expect } = require('@playwright/test');

// Test data (can also be moved to a JSON file)
const config = {
  baseUrl: 'https://prashanttest1.easysys.co.uk/',
  email: 'YOUR_EMAIL',
  password: 'YOUR_PASSWORD'
};

test('Login and create a new client', async ({ page }) => {

  // 1️⃣ Open application
  await page.goto(config.baseUrl, {
    waitUntil: 'load',
    timeout: 60000
  });

  // 2️⃣ Login
  await page.waitForSelector("input[formcontrolname='email'], input[type='text']", {
    state: 'visible'
  });

  await page.fill("input[formcontrolname='email'], input[type='text']", config.email);
  await page.fill("input[type='password']", config.password);
  await page.click("button[type='submit']");

  // 3️⃣ Wait for dashboard
  await page.waitForLoadState('networkidle');

  // 4️⃣ Click on Clients menu
await page.locator("//ul//li[2]//a[contains(@href,'clients')]").click();

 

  // 5️⃣ Click on Create Client button
  await page.waitForSelector(
    "button.inline-flex.items-center.px-4.py-2.border.border-transparent",
    { state: 'visible' }
  );

  await page.click(
    "button.inline-flex.items-center.px-4.py-2.border.border-transparent"
  );

  // 6️⃣ Fill Create Client form
  await page.waitForSelector("input[name='first_name']", { state: 'visible' });

  await page.fill("input[name='first_name']", 'John');
  await page.fill("input[name='last_name']", 'Doe');
  await page.fill("input[name='email']", 'john.doe@test.com');
  await page.fill("input[name='phone']", '9876543210');
  await page.fill("input[name='dob']", '1994-06-15');
  await page.selectOption("select[name='gender']", 'Male');
  await page.fill("input[name='address']", '123 Test Street');
  await page.fill("input[name='city']", 'Noida');
  await page.fill("input[name='state']", 'Uttar Pradesh');
  await page.fill("input[name='postal_code']", '201301');
  await page.fill("input[name='country']", 'India');

  // 7️⃣ Submit Create Client form
  await page.click("button[type='submit']");

  // (Optional) Assertion example
  // await expect(page.getByText('Client created successfully')).toBeVisible();

});
