import { test, expect } from '@playwright/test';

test('Login to Setuos Application', async ({ page }) => {

  // Navigate to Login Page
  await page.goto('https://setuosuat.easysys.co.uk/login');

  // Username
  const usernameField = page.getByRole('textbox', {
    name: 'Enter your username'
  });

  await expect(usernameField).toBeVisible({ timeout: 10000 });
  await usernameField.fill('admin');

  // Password
  const passwordField = page.getByRole('textbox', {
    name: 'Enter your password'
  });

  await expect(passwordField).toBeVisible({ timeout: 10000 });
  await passwordField.fill('admin123');

  // Sign In
  const signInButton = page.getByRole('button', {
    name: 'Sign In →'
  });

  await expect(signInButton).toBeEnabled({ timeout: 10000 });
  await signInButton.click();

  // Wait for page navigation/load
  await page.waitForLoadState('domcontentloaded');

  // Back Button
  const backButton = page.getByRole('link', { name: '↶' });

  await expect(backButton).toBeVisible({ timeout: 10000 });
  await backButton.click();

  // Wait for page to load after navigation
  await page.waitForLoadState('domcontentloaded');

  // Sign In Again
  await expect(signInButton).toBeVisible({ timeout: 10000 });
  await expect(signInButton).toBeEnabled({ timeout: 10000 });
  await signInButton.click();

  // Final page load wait
  await page.waitForLoadState('networkidle');

});
