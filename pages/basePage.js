/**
 * Base Page - Common methods used across all pages
 */
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a URL
   */
  async goto(url) {
    await this.page.goto(url);
  }

  /**
   * Wait for page to load
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Wait for network to be idle
   */
  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click on element by role
   */
  async clickByRole(role, name) {
    const element = this.page.getByRole(role, { name });
    await element.click();
  }

  /**
   * Fill text field
   */
  async fillText(selector, text) {
    await this.page.getByRole('textbox', { name: selector }).fill(text);
  }

  /**
   * Get element by role
   */
  getByRole(role, name) {
    return this.page.getByRole(role, { name });
  }

  /**
   * Get textbox by placeholder
   */
  getTextbox(placeholder) {
    return this.page.getByRole('textbox', { name: placeholder });
  }

  /**
   * Get button by name
   */
  getButton(name) {
    return this.page.getByRole('button', { name });
  }

  /**
   * Get link by name
   */
  getLink(name) {
    return this.page.getByRole('link', { name });
  }
}
