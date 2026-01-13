const { test, expect } = require('@playwright/test');

const URL = 'https://unifygrad.easysys.co.uk/';

// --- Use secure environment variables ---
const USERNAME = process.env.UNIFY_USER;
const PASSWORD = process.env.UNIFY_PASS;

if (!USERNAME || !PASSWORD) {
  throw new Error("❌ Please set UNIFY_USER and UNIFY_PASS before running the test.");
}

test('Verify login and select Prashant Test Client', async ({ page }) => {

  // Go to website
  await page.goto(URL, { waitUntil: 'networkidle' });

  // ------------------------------
  // FILL EMAIL
  // ------------------------------
  const emailField = page.getByPlaceholder(/email/i);
  await emailField.waitFor({ state: 'visible', timeout: 10000 });
  await emailField.fill(USERNAME);
  await page.waitForTimeout(500); // small wait after typing

  // ------------------------------
  // FILL PASSWORD
  // ------------------------------
  const passField = page.getByPlaceholder(/password/i);
  await passField.waitFor({ state: 'visible', timeout: 10000 });
  await passField.fill(PASSWORD);
  await page.waitForTimeout(500);

  // ------------------------------
  // CLICK LOGIN BUTTON
  // ------------------------------
  const loginButton = page.getByRole('button', { name: /login|sign in|log in/i });

  await loginButton.waitFor({ state: 'visible', timeout: 10000 });
  await loginButton.click();
  await page.waitForTimeout(2000); // wait after clicking login

  // Wait for dashboard or profile to appear
  await page.waitForLoadState('networkidle');

  // ------------------------------
  // VERIFY LOGIN SUCCESS
  // ------------------------------
  const loginSuccess = await Promise.any([
    page.getByText(/logout/i).isVisible().catch(() => false),
    page.getByText(/dashboard/i).isVisible().catch(() => false),
    page.getByText(/profile/i).isVisible().catch(() => false),
  ]).catch(() => false);

  if (!loginSuccess) {
    await page.screenshot({ path: 'login-failed.png', fullPage: true });
  }

  expect(loginSuccess).toBeTruthy();

  // ------------------------------
  // SELECT CLIENT AFTER LOGIN
  // ------------------------------
  const clientName = "prashant test client";

  const clientLocator = page.getByText(clientName, { exact: false }).first();

  await clientLocator.waitFor({ state: 'visible', timeout: 15000 });
  await page.waitForTimeout(1000); // wait before clicking the client

  const clientVisible = await clientLocator.isVisible().catch(() => false);

  if (!clientVisible) {
    await page.screenshot({ path: 'client-click-failed.png', fullPage: true });
  }

  expect(clientVisible).toBeTruthy();

  // Click the client name
  await clientLocator.click();

  // After clicking, wait for navigation
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);

});
