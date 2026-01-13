import { test, expect } from '@playwright/test';

/**
 * Test: Verify "Start Call" functionality
 * Steps implemented:
 * 1) Navigate to https://unifygrad.easysys.co.uk/
 * 2) Login with provided credentials
 * 3) Click on the client named "Prashant test, client"
 * 4) Click "Add Call Log"
 * 5) Click "Start Call" and assert that the call started
 *
 * Notes / assumptions:
 * - The page uses placeholders "Email" and "Password" for the login inputs (adjust if different).
 * - Button texts used: "Login", "Add Call Log", "Start Call". If the app uses different casing/wording
 *   update the selectors below.
 * - Credentials are placed inline for quick testing per user's request. For CI, move them to env vars or
 *   Playwright fixtures.
 */

test('Start call flow: login -> select client -> add call log -> start call', async ({ page }) => {
  test.setTimeout(120000); // allow up to 2 minutes for slow pages

  const url = 'https://unifygrad.easysys.co.uk/';
  // Use the credentials you supplied earlier; for CI move these into env vars
  const email = 'tyagivivek47@gmail.com';
  const password = 'Vivek0198@';
  const clientText = 'Prashant test'; // partial text to be robust

  // Helper: try multiple selector variants until one works
  async function clickAny(page, selectors, timeout = 30000) {
    for (const sel of selectors) {
      try {
        await page.waitForSelector(sel, { timeout: 2000 });
        await page.click(sel);
        return true;
      } catch (e) {
        // try next
      }
    }
    // fallback: try text-based click
    for (const sel of selectors) {
      try {
        await page.click(`text=${sel}`, { timeout });
        return true;
      } catch {}
    }
    return false;
  }

  // 1) Navigate to the site
  await page.goto(url, { waitUntil: 'domcontentloaded' });

  // 2) Login
  // Try common input placeholders used across app examples. Adjust if your site uses labels or different placeholders.
  const emailPlaceholders = ["Email", 'email', 'E-mail'];
  const passwordPlaceholders = ["Password", 'password'];

  let loggedIn = false;
  // Try filling by placeholder first
  for (const ph of emailPlaceholders) {
    try {
      const locator = page.getByPlaceholder(ph);
      await locator.fill(email);
      // small pause to allow any frontend validation/UI updates
      await page.waitForTimeout(700);
      loggedIn = true;
      break;
    } catch {}
  }
  if (!loggedIn) {
    // fallback: common name attributes
    try { await page.fill('input[name="email"]', email); await page.waitForTimeout(700); loggedIn = true; } catch {}
  }

  let passFilled = false;
  for (const ph of passwordPlaceholders) {
    try {
      const locator = page.getByPlaceholder(ph);
      await locator.fill(password);
      // small pause to let the page register the password input
      await page.waitForTimeout(700);
      passFilled = true;
      break;
    } catch {}
  }
  if (!passFilled) {
    try { await page.fill('input[name="password"]', password); await page.waitForTimeout(700); passFilled = true; } catch {}
  }

  if (!loggedIn || !passFilled) {
    throw new Error('Unable to locate login inputs by placeholder or name. Please update selectors in the test.');
  }

  // Submit/login button: try clicking common variants, otherwise press Enter on the password field
  // brief pause before trying to click the login button
  await page.waitForTimeout(500);
  let loginClicked = await clickAny(page, ['button[type="submit"]', 'button:has-text("Login")', 'text=Login']);
  if (!loginClicked) {
    // try pressing Enter in the password input as a fallback
    try {
      // try common locators for the typed password field
      const pwLocatorCandidates = ['input[name="password"]', 'input[type="password"]', 'input[placeholder*="Password"]'];
      for (const sel of pwLocatorCandidates) {
        try {
          await page.waitForSelector(sel, { timeout: 2000 });
          await page.press(sel, 'Enter');
          loginClicked = true;
          break;
        } catch {}
      }
    } catch {}
  }

  if (!loginClicked) {
    // Capture a screenshot to help debug selector problems and surface page title/URL
    await page.screenshot({ path: 'test-results/login-button-not-found.png', fullPage: true });
    const title = await page.title().catch(() => 'unknown');
    throw new Error(`Login button not found. Captured screenshot at test-results/login-button-not-found.png (page title: ${title}, url: ${page.url()})`);
  }

  // Wait a bit for the app to load after login
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  console.log('➡️ After login URL:', page.url(), 'title:', await page.title());

  // 3) Click on the client named "Prashant test, client"
  // Wait for client list to appear and click by partial text for robustness
  // More robust client selection: use case-insensitive text-match and regex to find any element containing 'Prashant'
  try {
    // Wait for something that resembles the client list to appear; try a few heuristics
    await page.waitForTimeout(1000);
    const clientLocator = page.getByText(/Prashant/i).first();
    await clientLocator.waitFor({ timeout: 30000 });
    await clientLocator.click();
  } catch (err) {
    // Save screenshot for debugging
    await page.screenshot({ path: 'test-results/client-not-found.png', fullPage: true });
    throw new Error('Unable to find the client element. Saved screenshot to test-results/client-not-found.png. Update client selector.');
  }

  // 4) Click on the "Add Call Log" button
  const addCallClicked = await clickAny(page, ['button:has-text("Add Call Log")', 'text=Add Call Log', 'text=Add call log']);
  if (!addCallClicked) throw new Error('Could not find "Add Call Log" button. Update selector.');

  // Wait for Add Call Log UI (modal/form) to appear
  await page.waitForTimeout(1000);

  // 5) Click on "Start Call"
  const startClicked = await clickAny(page, ['button:has-text("Start Call")', 'text=Start Call', 'button:has-text("Start")']);
  if (!startClicked) throw new Error('Could not find "Start Call" button. Update selector.');

  // 6) Assert that the call started — application may show "Calling", "In Call" or similar
  const callStarted = await (async () => {
    const possibleIndicators = ['Calling', 'In Call', 'Call in progress', 'Connected', 'On Call'];
    for (const text of possibleIndicators) {
      try {
        await page.waitForSelector(`text=${text}`, { timeout: 10000 });
        return text;
      } catch {}
    }
    return null;
  })();

  if (callStarted) {
    console.log(`✅ Call started — detected indicator: ${callStarted}`);
    expect(callStarted).toBeTruthy();
  } else {
    // If no textual indicator, try to detect a Hangup/End call button as evidence
    const hangupFound = await clickAny(page, ['button:has-text("Hang up")', 'button:has-text("End Call")', 'text=Hangup']);
    if (hangupFound) {
      console.log('✅ Call appears to be active (found hangup/end button)');
      expect(hangupFound).toBeTruthy();
    } else {
      // Final debugging step: capture screenshot and page HTML snapshot to help you inspect
      await page.screenshot({ path: 'test-results/call-start-unknown.png', fullPage: true });
      const html = await page.content();
      // Save a small HTML snapshot to disk to inspect (may include sensitive data; remove if not desired)
      const fs = require('fs');
      try { fs.writeFileSync('test-results/call-page-snapshot.html', html); } catch (e) {}
      throw new Error('Unable to confirm that the call started. Saved screenshot to test-results/call-start-unknown.png and HTML snapshot to test-results/call-page-snapshot.html. Inspect and update indicators in the test.');
    }
  }
});
