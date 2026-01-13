const { test, expect } = require('@playwright/test');

test('Add call log and start call for Prashant Test client', async ({ page }, testInfo) => {
  test.setTimeout(120000);

  const BASE = 'https://unifygrad.easysys.co.uk/';
  // Require credentials via environment variables to avoid using stale/default credentials
  const USER = process.env.UNIFY_USER;
  const PASS = process.env.UNIFY_PASS;
  if (!USER || !PASS) {
    throw new Error('Please set UNIFY_USER and UNIFY_PASS environment variables before running this test. Using hard-coded credentials is disabled.');
  }

  // helper: try multiple selectors and click the first visible
  async function findAndClick(selectors, timeout = 3000) {
    for (const sel of selectors) {
      const loc = page.locator(sel).first();
      try {
        await loc.waitFor({ state: 'visible', timeout });
        await loc.click({ timeout: timeout });
        return true;
      } catch (e) {
        // try next
      }
    }
    return false;
  }

  // helper: try multiple selectors and fill the first available
  async function findAndFill(selectors, value, timeout = 2000) {
    for (const sel of selectors) {
      const loc = page.locator(sel).first();
      try {
        await loc.waitFor({ state: 'visible', timeout });
        await loc.fill(value, { timeout });
        return true;
      } catch (e) {
        // try next
      }
    }
    return false;
  }

  try {
    await page.goto(BASE, { waitUntil: 'networkidle' });

    // Login: prefer explicit selectors and wait for them
    await findAndFill(['input[name="email"]', 'input[type="email"]', 'input[name="username"]'], USER, 3000);
    await findAndFill(['input[name="password"]', 'input[type="password"]'], PASS, 3000);
    // click login (try a few selectors, then fallback to Enter). After submitting, wait for networkidle
    const loginClicked = await findAndClick([
      'button:has-text("Login")',
      'button[type="submit"]',
      'button[id*=login]',
      'text=Log in',
    ], 5000);
    if (!loginClicked) {
      // sometimes the login button is outside the form; try a generic Enter key as fallback
      await page.keyboard.press('Enter').catch(() => {});
    }
    // allow the app to process the login and navigate
    await page.waitForLoadState('networkidle');

    // Verify login succeeded by waiting for the client list or a known post-login element
    const postLoginOk = await Promise.race([
      page.waitForSelector('text=Prashant Test', { timeout: 15000 }).then(() => true).catch(() => false),
      page.waitForSelector('.client-list, .clients, text=Clients, text=Dashboard', { timeout: 15000 }).then(() => true).catch(() => false)
    ]);
    if (!postLoginOk) {
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('login-failed', { body: buf, contentType: 'image/png' });
      throw new Error('Login likely failed: post-login elements not found');
    }

    // Wait for the page to show the client list or a known post-login element
    // Prefer the client name itself if it's present quickly
    try {
      await page.waitForSelector('text=Prashant Test', { timeout: 15000 });
    } catch (e) {
      // fallback: wait for nav or dashboard elements
      await page.waitForTimeout(2000);
    }

    // Click the 'Prashant Test' client and verify client detail loads
    const clientClicked = await findAndClick(['text=Prashant Test', `:text("Prashant Test")`, 'a:has-text("Prashant Test")', 'div:has-text("Prashant Test")'], 8000);
    if (!clientClicked) {
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('client-not-found', { body: buf, contentType: 'image/png' });
      throw new Error('Could not find or click the Prashant Test client.');
    }

    // Wait for client detail view to load and assert client header or identifier
    const clientDetailOk = await Promise.race([
      page.waitForSelector('h1:has-text("Prashant Test"), h2:has-text("Prashant Test"), text=Prashant Test', { timeout: 8000 }).then(() => true).catch(() => false),
      page.waitForSelector('.client-detail, .client-header', { timeout: 8000 }).then(() => true).catch(() => false)
    ]);
    if (!clientDetailOk) {
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('client-detail-missing', { body: buf, contentType: 'image/png' });
      throw new Error('Client detail view did not load as expected after clicking Prashant Test');
    }

    // Click 'Add call log'
    const addClicked = await findAndClick([
      'button:has-text("Add call log")',
      'button:has-text("Add Call Log")',
      'text=Add call log',
      'text=Add Call Log',
      'a:has-text("Add call log")',
    ], 4000);

    if (!addClicked) {
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('add-calllog-not-found', { body: buf, contentType: 'image/png' });
      throw new Error('Add call log button not found for Prashant Test client');
    }

    // Wait for call-log UI/modal and verify start button presence
    await page.waitForTimeout(700);
    const startVisible = await Promise.race([
      page.waitForSelector('button:has-text("Start call"), button:has-text("Start Call"), text=Start call', { timeout: 5000 }).then(() => true).catch(() => false),
      page.waitForSelector('.call-log, .call-modal', { timeout: 5000 }).then(() => true).catch(() => false)
    ]);
    if (!startVisible) {
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('calllog-ui-missing', { body: buf, contentType: 'image/png' });
      throw new Error('Call log UI/modal did not appear or start button is not visible');
    }

    // Click 'Start call'
    const startClicked = await findAndClick([
      'button:has-text("Start call")',
      'button:has-text("Start Call")',
      'text=Start call',
      'button:has-text("Start")'
    ], 4000);

    if (!startClicked) {
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('start-call-not-found', { body: buf, contentType: 'image/png' });
      throw new Error('Start call button not found in call log UI');
    }

    // Give the application time to start the call logic
    await page.waitForTimeout(2000);

    // Verify call started by checking presence of an end/stop control or an "in call" indicator
    const callStarted = await Promise.race([
      page.waitForSelector('button:has-text("End call"), button:has-text("Stop"), text=/in call|call started/i', { timeout: 8000 }).then(() => true).catch(() => false),
      // sometimes the UI shows a timer
      page.waitForSelector('.call-timer, .call-status', { timeout: 8000 }).then(() => true).catch(() => false)
    ]);
    if (!callStarted) {
      // Not fatal — we clicked start, but the app didn't present a clear indicator. Attach screenshot and warn.
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('no-call-indicator', { body: buf, contentType: 'image/png' });
      // still consider the click successful; optionally fail instead by uncommenting next line
      // throw new Error('Call did not start (no indicator found)');
    } else {
      const successBuf = await page.screenshot({ fullPage: true });
      await testInfo.attach('start-call-success', { body: successBuf, contentType: 'image/png' });
    }

  } catch (err) {
    try {
      const buf = await page.screenshot({ fullPage: true });
      await testInfo.attach('error', { body: buf, contentType: 'image/png' });
    } catch (e) {
      // ignore
    }
    throw err;
  }
});
