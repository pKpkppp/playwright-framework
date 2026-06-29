/**
 * File Handling - Utilities for file upload and download
 * Supports: Excel (.xlsx, .xls, .csv), PDF (.pdf)
 */

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

export class FileHandling {
  constructor(page) {
    this.page = page;
    this.downloadPath = path.join(process.cwd(), 'downloads');
    this.uploadPath = path.join(process.cwd(), 'uploads');
    this.testDataPath = path.join(process.cwd(), 'test-data');
    
    // Create directories if they don't exist
    [this.downloadPath, this.uploadPath, this.testDataPath].forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });
  }

  /**
   * Upload a file by providing file path and selector
   * @param {string} filePath - Full path to the file to upload
   * @param {string} selector - Selector for file input element
   */
  async uploadFile(filePath, selector) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }
    
    const fileInput = this.page.locator(selector);
    await fileInput.setInputFiles(filePath);
    console.log(`✓ File uploaded: ${filePath}`);
  }

  /**
   * Upload multiple files
   * @param {string[]} filePaths - Array of file paths
   * @param {string} selector - Selector for file input element
   */
  async uploadMultipleFiles(filePaths, selector) {
    const validPaths = filePaths.map(filePath => {
      if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
      }
      return filePath;
    });
    
    const fileInput = this.page.locator(selector);
    await fileInput.setInputFiles(validPaths);
    console.log(`✓ ${validPaths.length} files uploaded successfully`);
  }

  /**
   * Download a file by clicking on download link/button
   * @param {string} selector - Selector for download element
   * @param {string} fileName - Expected file name (optional)
   */
  async downloadFile(selector, fileName = null) {
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.locator(selector).click();
    const download = await downloadPromise;
    
    let savedPath;
    if (fileName) {
      savedPath = path.join(this.downloadPath, fileName);
    } else {
      savedPath = path.join(this.downloadPath, download.suggestedFilename());
    }
    
    await download.saveAs(savedPath);
    console.log(`✓ File downloaded: ${savedPath}`);
    return savedPath;
  }

  /**
   * Download file by clicking element and verify file type
   * @param {string} selector - Selector for download element
   * @param {string} expectedFileType - Expected file extension (pdf, xlsx, xls, csv)
   */
  async downloadFileAndVerify(selector, expectedFileType) {
    const downloadPromise = this.page.waitForEvent('download');
    await this.page.locator(selector).click();
    const download = await downloadPromise;
    
    const suggestedFilename = download.suggestedFilename();
    const fileExtension = path.extname(suggestedFilename).toLowerCase().replace('.', '');
    
    if (fileExtension !== expectedFileType.toLowerCase()) {
      throw new Error(
        `File type mismatch. Expected: ${expectedFileType}, Got: ${fileExtension}`
      );
    }
    
    const savedPath = path.join(this.downloadPath, suggestedFilename);
    await download.saveAs(savedPath);
    console.log(`✓ File downloaded and verified: ${savedPath}`);
    return savedPath;
  }

  /**
   * Read Excel file data
   * @param {string} filePath - Path to Excel file
   * @param {string} sheetName - Sheet name (default: first sheet)
   */
  readExcelFile(filePath, sheetName = null) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }
    
    const workbook = XLSX.readFile(filePath);
    const sheet = sheetName ? workbook.Sheets[sheetName] : workbook.Sheets[workbook.SheetNames[0]];
    
    if (!sheet) {
      throw new Error(`Sheet not found: ${sheetName}`);
    }
    
    const data = XLSX.utils.sheet_to_json(sheet);
    console.log(`✓ Excel file read: ${filePath}`);
    return data;
  }

  /**
   * Get all sheet names from Excel file
   * @param {string} filePath - Path to Excel file
   */
  getExcelSheetNames(filePath) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }
    
    const workbook = XLSX.readFile(filePath);
    return workbook.SheetNames;
  }

  /**
   * Get specific cell value from Excel
   * @param {string} filePath - Path to Excel file
   * @param {string} sheetName - Sheet name
   * @param {string} cellAddress - Cell address (e.g., 'A1')
   */
  getExcelCellValue(filePath, sheetName, cellAddress) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }
    
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[sheetName];
    
    if (!sheet) {
      throw new Error(`Sheet not found: ${sheetName}`);
    }
    
    const cell = sheet[cellAddress];
    return cell ? cell.v : null;
  }

  /**
   * Verify file exists after download
   * @param {string} fileName - File name to check
   */
  fileExists(fileName) {
    const filePath = path.join(this.downloadPath, fileName);
    const exists = fs.existsSync(filePath);
    console.log(`File ${fileName}: ${exists ? '✓ Found' : '✗ Not found'}`);
    return exists;
  }

  /**
   * Get file size
   * @param {string} fileName - File name
   */
  getFileSize(fileName) {
    const filePath = path.join(this.downloadPath, fileName);
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${filePath}`);
    }
    
    const stats = fs.statSync(filePath);
    const sizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`File size: ${sizeInMB} MB`);
    return stats.size;
  }

  /**
   * Clear downloads directory
   */
  clearDownloads() {
    if (fs.existsSync(this.downloadPath)) {
      const files = fs.readdirSync(this.downloadPath);
      files.forEach(file => {
        fs.unlinkSync(path.join(this.downloadPath, file));
      });
      console.log('✓ Downloads directory cleared');
    }
  }

  /**
   * Get list of all downloaded files
   */
  getDownloadedFiles() {
    if (!fs.existsSync(this.downloadPath)) {
      return [];
    }
    
    const files = fs.readdirSync(this.downloadPath);
    console.log(`Downloaded files: ${files.length}`);
    return files;
  }

  /**
   * Create a test Excel file for upload
   * @param {string} fileName - File name to create
   * @param {array} data - Array of objects containing data
   * @param {string} location - 'uploads' or 'test-data' (default: 'test-data')
   */
  createTestExcelFile(fileName, data, location = 'test-data') {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    
    const targetPath = location === 'uploads' ? this.uploadPath : this.testDataPath;
    const filePath = path.join(targetPath, fileName);
    
    XLSX.writeFile(wb, filePath);
    console.log(`✓ Test Excel file created: ${filePath}`);
    return filePath;
  }

  /**
   * Create a test CSV file for upload
   * @param {string} fileName - File name to create
   * @param {array} data - Array of objects containing data
   * @param {string} location - 'uploads' or 'test-data' (default: 'test-data')
   */
  createTestCSVFile(fileName, data, location = 'test-data') {
    const ws = XLSX.utils.json_to_sheet(data);
    const csv = XLSX.utils.sheet_to_csv(ws);
    
    const targetPath = location === 'uploads' ? this.uploadPath : this.testDataPath;
    const filePath = path.join(targetPath, fileName);
    
    fs.writeFileSync(filePath, csv);
    console.log(`✓ Test CSV file created: ${filePath}`);
    return filePath;
  }

  /**
   * Get download path
   */
  getDownloadPath() {
    return this.downloadPath;
  }

  /**
   * Get upload path
   */
  getUploadPath() {
    return this.uploadPath;
  }

  /**
   * Get test-data path
   */
  getTestDataPath() {
    return this.testDataPath;
  }
}
