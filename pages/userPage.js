/**
 * User Page - Handles user module operations
 */
import { BasePage } from './basePage.js';
import { expect } from '@playwright/test';

export class UserPage extends BasePage {
  constructor(page) {
    super(page);
    this.userMenu = () => this.getLink('👤 User');
    this.addUserBtn = () => this.getLink('+ Add User');
    this.firstNameField = () => this.getTextbox('e.g. John');
    this.lastNameField = () => this.getTextbox('e.g. Doe');
    this.emailField = () => this.getTextbox('user@example.com');
    this.passwordField = () => this.getTextbox('Minimum 6 characters');
    this.createUserBtn = () => this.getButton('Create User');
    this.saveChangesBtn = () => this.getButton('Save Changes');
    this.editBtn = () => this.page.getByRole('link', { name: 'Edit' });
    this.deleteBtn = () => this.page.getByRole('link', { name: 'Delete' });
    this.confirmDeleteBtn = () => this.getButton('Yes, delete it');
    this.searchField = () => this.getTextbox('Search');
  }

  /**
   * Navigate to User module
   */
  async navigateToUserModule() {
    const userMenu = this.userMenu();
    await expect(userMenu).toBeVisible();
    await userMenu.click();
  }

  /**
   * Click Add User button
   */
  async clickAddUser() {
    await this.addUserBtn().click();
  }

  /**
   * Fill user form
   */
  async fillUserForm(firstName, lastName, email, password) {
    await this.firstNameField().fill(firstName);
    await this.lastNameField().fill(lastName);
    await this.emailField().fill(email);
    await this.passwordField().fill(password);
  }

  /**
   * Create user
   */
  async createUser(firstName, lastName, email, password) {
    await this.navigateToUserModule();
    await this.clickAddUser();
    await this.fillUserForm(firstName, lastName, email, password);
    await this.createUserBtn().click();
  }

  /**
   * Click edit user button
   */
  async clickEditUser(index = 0) {
    await this.editBtn().nth(index).click();
  }

  /**
   * Edit user with new data
   */
  async editUser(firstName, lastName, email, password) {
    await this.firstNameField().clear();
    await this.firstNameField().fill(firstName);
    await this.lastNameField().clear();
    await this.lastNameField().fill(lastName);
    await this.emailField().clear();
    await this.emailField().fill(email);
    if (password) {
      await this.passwordField().clear();
      await this.passwordField().fill(password);
    }
    await this.saveChangesBtn().click();
  }

  /**
   * Delete user
   */
  async deleteUser(index = 0) {
    await this.deleteBtn().nth(index).click();
    await this.confirmDeleteBtn().click();
  }

  /**
   * Search for user
   */
  async searchUser(searchTerm) {
    await this.searchField().fill(searchTerm);
    await this.waitForNetworkIdle();
  }

  /**
   * View user details
   */
  async viewUserDetails(userName) {
    await this.getLink(userName).click();
  }
}
