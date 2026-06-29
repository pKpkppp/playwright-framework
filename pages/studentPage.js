/**
 * Student Page - Handles student module operations
 */
import { BasePage } from './basePage.js';
import { expect } from '@playwright/test';

export class StudentPage extends BasePage {
  constructor(page) {
    super(page);
    this.studentMenu = () => this.getLink('🎓 Student');
    this.addStudentBtn = () => this.getLink('+ Add Student');
    this.firstNameField = () => this.getTextbox('e.g. John');
    this.lastNameField = () => this.getTextbox('e.g. Doe');
    this.emailField = () => this.getTextbox('student@example.com');
    this.passwordField = () => this.getTextbox('Minimum 6 characters');
    this.createStudentBtn = () => this.getButton('Create Student');
    this.saveChangesBtn = () => this.getButton('Save Changes');
    this.editBtn = () => this.page.getByRole('link', { name: 'Edit' });
    this.deactivateBtn = () => this.page.getByRole('link', { name: '⏸' });
    this.activateBtn = () => this.page.getByRole('link', { name: '▶' });
    this.deleteBtn = () => this.page.getByRole('link', { name: 'Delete' });
    this.confirmDeleteBtn = () => this.getButton('Yes, delete it');
  }

  /**
   * Navigate to Student module
   */
  async navigateToStudentModule() {
    const studentMenu = this.studentMenu();
    await expect(studentMenu).toBeVisible();
    await studentMenu.click();
  }

  /**
   * Click Add Student button
   */
  async clickAddStudent() {
    await this.addStudentBtn().click();
  }

  /**
   * Fill student form
   */
  async fillStudentForm(firstName, lastName, email, password) {
    await this.firstNameField().fill(firstName);
    await this.lastNameField().fill(lastName);
    await this.emailField().fill(email);
    await this.passwordField().fill(password);
  }

  /**
   * Create student
   */
  async createStudent(firstName, lastName, email, password) {
    await this.navigateToStudentModule();
    await this.clickAddStudent();
    await this.fillStudentForm(firstName, lastName, email, password);
    await this.createStudentBtn().click();
  }

  /**
   * Edit student - click edit button
   */
  async clickEditStudent(index = 0) {
    await this.editBtn().nth(index).click();
  }

  /**
   * Update student last name
   */
  async updateStudentLastName(newLastName) {
    await this.lastNameField().clear();
    await this.lastNameField().fill(newLastName);
    await this.saveChangesBtn().click();
  }

  /**
   * Edit student with new data
   */
  async editStudent(firstName, lastName, email, password) {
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
   * Deactivate student
   */
  async deactivateStudent(index = 0) {
    await this.deactivateBtn().nth(index).click();
    await this.waitForNetworkIdle();
  }

  /**
   * Activate student
   */
  async activateStudent(index = 0) {
    await this.activateBtn().nth(index).click();
    await this.waitForNetworkIdle();
  }

  /**
   * Delete student
   */
  async deleteStudent(index = 0) {
    await this.deleteBtn().nth(index).click();
    await this.confirmDeleteBtn().click();
  }

  /**
   * View student details
   */
  async viewStudentDetails(studentName) {
    await this.getLink(studentName).click();
  }
}
