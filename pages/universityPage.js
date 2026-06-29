/**
 * University Page - Handles university module operations
 */
import { BasePage } from './basePage.js';
import { expect } from '@playwright/test';

export class UniversityPage extends BasePage {
  constructor(page) {
    super(page);
    this.universityMenu = () => this.getLink('🏫 University');
    this.addUniversityBtn = () => this.getLink('+ Add University');
    this.universityNameField = () => this.getTextbox('e.g. IIT Bombay');
    this.slugNameField = () => this.getTextbox('auto-generated from name');
    this.totalStudentsField = () => this.page.locator('input[type="number"]').first();
    this.officialWebsiteField = () => this.getTextbox('https://university.ac.in');
    this.admissionFormLinkField = () => this.getTextbox('https://university.ac.in/apply');
    this.universityLocationField = () => this.getTextbox('e.g. Mumbai, Maharashtra');
    this.universityTypeDropdown = () => this.page.locator('select').first();
    this.accreditationField = () => this.getTextbox('e.g. NAAC A++, NBA, NIRF Top 10');
    this.rankingField = () => this.getTextbox('e.g. NIRF #42, QS #500, Times #300');
    this.applicationFeeField = () => this.page.locator('input[placeholder*="Application"]');
    this.minAnnualFeesField = () => this.page.locator('input[placeholder*="Minimum"]');
    this.maxAnnualFeesField = () => this.page.locator('input[placeholder*="Maximum"]');
    this.statusDropdown = () => this.page.locator('select').nth(1);
    this.tagField = () => this.getTextbox('e.g. IIT, NIT, Research');
    this.universityImageUpload = () => this.page.locator('input[type="file"]');
    this.universityOverviewEditor = () => this.page.locator('[contenteditable="true"]').first();
    this.scholarshipDetailsEditor = () => this.page.locator('[contenteditable="true"]').nth(1);
    this.placementsEditor = () => this.page.locator('[contenteditable="true"]').nth(2);
    this.createUniversityBtn = () => this.getButton('Create University');
    this.cancelBtn = () => this.getButton('Cancel');
  }

  /**
   * Navigate to University module
   */
  async navigateToUniversityModule() {
    const universityMenu = this.universityMenu();
    await expect(universityMenu).toBeVisible();
    await universityMenu.click();
  }

  /**
   * Click Add University button
   */
  async clickAddUniversity() {
    await this.addUniversityBtn().click();
  }

  /**
   * Fill university name
   */
  async fillUniversityName(name) {
    await this.universityNameField().fill(name);
  }

  /**
   * Fill slug name
   */
  async fillSlugName(slug) {
    await this.slugNameField().fill(slug);
  }

  /**
   * Fill total students
   */
  async fillTotalStudents(count) {
    await this.totalStudentsField().fill(count.toString());
  }

  /**
   * Fill official website
   */
  async fillOfficialWebsite(url) {
    await this.officialWebsiteField().fill(url);
  }

  /**
   * Fill admission form link
   */
  async fillAdmissionFormLink(url) {
    await this.admissionFormLinkField().fill(url);
  }

  /**
   * Fill university location
   */
  async fillUniversityLocation(location) {
    await this.universityLocationField().fill(location);
  }

  /**
   * Select university type from dropdown
   */
  async selectUniversityType(type) {
    await this.universityTypeDropdown().selectOption(type);
  }

  /**
   * Fill accreditation
   */
  async fillAccreditation(accreditation) {
    await this.accreditationField().fill(accreditation);
  }

  /**
   * Fill ranking
   */
  async fillRanking(ranking) {
    await this.rankingField().fill(ranking);
  }

  /**
   * Fill application fee
   */
  async fillApplicationFee(fee) {
    await this.applicationFeeField().fill(fee.toString());
  }

  /**
   * Fill minimum annual fees
   */
  async fillMinAnnualFees(fees) {
    await this.minAnnualFeesField().fill(fees.toString());
  }

  /**
   * Fill maximum annual fees
   */
  async fillMaxAnnualFees(fees) {
    await this.maxAnnualFeesField().fill(fees.toString());
  }

  /**
   * Select status (Active/Inactive)
   */
  async selectStatus(status) {
    await this.statusDropdown().selectOption(status);
  }

  /**
   * Fill university tags
   */
  async fillUniversityTag(tag) {
    await this.tagField().fill(tag);
  }

  /**
   * Upload university image
   */
  async uploadUniversityImage(filePath) {
    await this.universityImageUpload().setInputFiles(filePath);
  }

  /**
   * Fill university overview (rich text editor)
   */
  async fillUniversityOverview(content) {
    const editor = this.universityOverviewEditor();
    await editor.click();
    await editor.fill(content);
  }

  /**
   * Fill scholarship details (rich text editor)
   */
  async fillScholarshipDetails(content) {
    const editor = this.scholarshipDetailsEditor();
    await editor.click();
    await editor.fill(content);
  }

  /**
   * Fill placements information (rich text editor)
   */
  async fillPlacements(content) {
    const editor = this.placementsEditor();
    await editor.click();
    await editor.fill(content);
  }

  /**
   * Fill complete university form with all fields
   */
  async fillUniversityForm(universityData) {
    await this.fillUniversityName(universityData.name);
    await this.fillSlugName(universityData.slug);
    await this.fillTotalStudents(universityData.totalStudents);
    await this.fillOfficialWebsite(universityData.website);
    await this.fillAdmissionFormLink(universityData.admissionFormLink);
    await this.fillUniversityLocation(universityData.location);
    await this.selectUniversityType(universityData.type);
    await this.fillAccreditation(universityData.accreditation);
    await this.fillRanking(universityData.ranking);
    await this.fillApplicationFee(universityData.applicationFee);
    await this.fillMinAnnualFees(universityData.minAnnualFees);
    await this.fillMaxAnnualFees(universityData.maxAnnualFees);
    await this.selectStatus(universityData.status);
    await this.fillUniversityTag(universityData.tag);
    
    if (universityData.imagePath) {
      await this.uploadUniversityImage(universityData.imagePath);
    }
    
    await this.fillUniversityOverview(universityData.overview);
    await this.fillScholarshipDetails(universityData.scholarshipDetails);
    await this.fillPlacements(universityData.placements);
  }

  /**
   * Create university with all fields
   */
  async createUniversity(universityData) {
    await this.navigateToUniversityModule();
    await this.clickAddUniversity();
    await this.fillUniversityForm(universityData);
    await this.createUniversityBtn().click();
  }

  /**
   * Click cancel button
   */
  async clickCancel() {
    await this.cancelBtn().click();
  }
}
