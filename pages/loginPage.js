/**
 * Login Page - Handles login functionality
 */
import { BasePage } from './basePage.js';
import { expect } from '@playwright/test';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginUrl = 'https://setuosuat.easysys.co.uk/login';
    this.usernameField = () => this.getTextbox('Enter your username');
    this.passwordField = () => this.getTextbox('Enter your password');
    this.eyeButton = () => this.page.getByRole('button', { name: '👁' });
    this.signInButton = () => this.getButton(/Sign In/i);
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.goto(this.loginUrl);
    await expect(this.usernameField()).toBeVisible();
  }

  /**
   * Enter username
   */
  async enterUsername(username) {
    await this.usernameField().fill(username);
  }

  /**
   * Enter password
   */
  async enterPassword(password) {
    await this.passwordField().fill(password);
  }

  /**
   * Toggle password visibility
   */
  async togglePasswordVisibility() {
    const eyeButton = this.eyeButton();
    if (await eyeButton.isVisible()) {
      await eyeButton.click();
    }
  }

  /**
   * Click Sign In button
   */
  async clickSignIn() {
    await this.signInButton().click();
  }

  /**
   * Perform login
   */
  async login(username, password) {
    await this.navigateToLogin();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickSignIn();
    await this.waitForPageLoad();
  }

  /**
   * Verify login successful
   */
  async verifyLoginSuccess() {
    await expect(this.page).not.toHaveURL(/login/i);
  }
}
