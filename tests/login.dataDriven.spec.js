const { test, expect } = require('@playwright/test');

test('data-driven login using credentials shown on main page', async ({ page }) => {
  // Go to the login page
  await page.goto('https://www.saucedemo.com/');

  // Read username list and password text from the page so test uses the values shown on the site
  const credsLocator = page.locator('.login_credentials, .login_credentials_wrap-inner');
  const credsText = (await credsLocator.first().textContent()) || '';

  const pwdLocator = page.locator('.login_password');
  const pwdText = (await pwdLocator.first().textContent()) || '';

  // Parse usernames: lines that look like usernames (skip heading lines)
  const possibleLines = credsText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  // Keep lines that look like usernames (underscore or alphanumeric) and not the header
  const usernames = possibleLines.filter(l => !/accepted usernames/i.test(l) && /[a-z0-9_]+/i.test(l));

  // Parse password after ':' if present
  let password = 'secret_sauce';
  const pwdMatch = pwdText.match(/:\s*(\S+)/);
  if (pwdMatch) password = pwdMatch[1].trim();

  // If we didn't find usernames, fallback to known list
  if (usernames.length === 0) {
    usernames.push('standard_user', 'locked_out_user', 'problem_user', 'performance_glitch_user');
  }

  for (const user of usernames) {
    await test.step(`Attempt login for ${user}`, async () => {
      // Ensure we're on login page
      await expect(page.locator('#login_button_container')).toBeVisible();

      // Fill and submit
      await page.fill('#user-name', user);
      await page.fill('#password', password);
      await page.click('#login-button');

      // Determine success: inventory page visible or URL contains /inventory
      const inventory = page.locator('.inventory_list');
      const error = page.locator('[data-test="error"]');

      // Wait briefly for either outcome
      await Promise.race([
        inventory.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {}),
        error.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {}),
      ]);

      if (await inventory.isVisible()) {
        // Successful login — assert URL and then log out to prepare next iteration
        await expect(page).toHaveURL(/.*inventory.html/);

        // Open menu and logout
        await page.click('#react-burger-menu-btn');
        await page.click('#logout_sidebar_link');
        // back to login page
        await expect(page.locator('#login_button_container')).toBeVisible();
      } else {
        // Expect an error visible for failed login (e.g., locked_out_user)
        await expect(error).toBeVisible();
        // Clear fields so next iteration starts fresh
        await page.fill('#user-name', '');
        await page.fill('#password', '');
      }
    });
  }
});
