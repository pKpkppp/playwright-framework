const { test, expect } = require('@playwright/test');

const URL = 'https://unifygrad.easysys.co.uk/';
const USERNAME = 'prashant.test@example.com';
const PASSWORD = 'Vivek0198@';

test('verify login with provided credentials', async ({ page }) => {
	// Navigate to login page
	await page.goto(URL, { waitUntil: 'networkidle' });

	// Helper to find a working selector from candidates and fill it
	async function findAndFill(page, candidates, value) {
		for (const sel of candidates) {
			const el = await page.$(sel);
			if (el) {
				try {
					await page.fill(sel, value);
					return sel;
				} catch (e) {
					// try typing if fill fails
					await page.focus(sel);
					await page.keyboard.type(value);
					return sel;
				}
			}
		}
		return null;
	}

	const emailCandidates = [
		'input[type="email"]',
		'input[name="email"]',
		'input[name="username"]',
		'input#email',
		'input#username',
		'input[placeholder*="email"]',
		'input[placeholder*="Email"]',
		'input[type="text"]'
	];
	const passCandidates = [
		'input[type="password"]',
		'input[name="password"]',
		'input#password',
		'input[placeholder*="password"]',
		'input[placeholder*="Password"]'
	];

	const emailSel = await findAndFill(page, emailCandidates, USERNAME);
	const passSel = await findAndFill(page, passCandidates, PASSWORD);

	// Submit the form using common submit buttons or Enter
	const submitCandidates = [
		'button[type="submit"]',
		'input[type="submit"]',
		'button:has-text("Login")',
		'button:has-text("Log in")',
		'button:has-text("Sign in")',
		'button:has-text("Sign In")'
	];

	let clicked = false;
	for (const s of submitCandidates) {
		const el = await page.$(s);
		if (el) { await el.click(); clicked = true; break; }
	}
	if (!clicked) {
		// fallback: press Enter in password field if available, else press Enter on page
		if (passSel) await page.press(passSel, 'Enter').catch(() => {});
		else await page.keyboard.press('Enter').catch(() => {});
	}

	// Wait briefly for login to process
	await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});

	// Check for common success indicators
	const successSelectors = [
		'text=Logout',
		'text=Log out',
		'text=Dashboard',
		'text=Profile',
		'a[href*="logout"]'
	];
	let success = false;
	for (const s of successSelectors) {
		if (await page.$(s)) { success = true; break; }
	}

	// Fallback: consider login successful if URL changed away from login
	if (!success) {
		const current = page.url();
		if (!current.toLowerCase().includes('login') && !current.toLowerCase().includes('signin')) {
			success = true;
		}
	}

	// On failure capture screenshot for debugging
	if (!success) {
		await page.screenshot({ path: 'login-failed.png', fullPage: true });
	}

	expect(success).toBeTruthy();

	// --- Added: click on "prashant test client" after successful login ---
	// Try several selectors and a case-insensitive XPath fallback.
	const clientSelectors = [
		'text="prashant test client"',
		'text=Prashant test client',
		'a:has-text("prashant test client")',
		'button:has-text("prashant test client")',
		'div:has-text("prashant test client")',
		'li:has-text("prashant test client")',
		'span:has-text("prashant test client")'
	];

	let clientClicked = false;
	for (const sel of clientSelectors) {
		const el = await page.$(sel);
		if (el) {
			try {
				await el.click();
				clientClicked = true;
				break;
			} catch (e) {
				// try clicking via locator if direct click fails
				try { await page.locator(sel).first().click(); clientClicked = true; break; } catch (e2) { /* continue */ }
			}
		}
	}

	if (!clientClicked) {
		// Case-insensitive XPath fallback
		const xpath = `//*[contains(translate(normalize-space(.), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'prashant test client')]`;
		const el = await page.$(xpath);
		if (el) {
			try { await el.click(); clientClicked = true; } catch (e) { /* ignore */ }
		}
	}

	if (!clientClicked) {
		await page.screenshot({ path: 'client-click-failed.png', fullPage: true });
	}

	expect(clientClicked).toBeTruthy();
});
