/**
 * File Paths Configuration
 * Centralized configuration for all file upload/download paths
 */

const path = require('path');

const BASE_PATH = process.cwd();

const FILE_PATHS = {
  // Directories
  downloads: path.join(BASE_PATH, 'downloads'),
  uploads: path.join(BASE_PATH, 'uploads'),
  testData: path.join(BASE_PATH, 'test-data'),
  fixtures: path.join(BASE_PATH, 'fixtures'),
  logs: path.join(BASE_PATH, 'logs'),
  reports: path.join(BASE_PATH, 'reports'),
  htmlReport: path.join(BASE_PATH, 'reports', 'html'),
  screenshots: path.join(BASE_PATH, 'screenshots'),
  storageState: path.join(BASE_PATH, 'storageState'),
  testResults: path.join(BASE_PATH, 'test-results'),
  artifacts: path.join(BASE_PATH, 'test-results', 'artifacts'),
  
  // Sample Test Files - Excel
  sampleExcel: path.join(BASE_PATH, 'uploads', 'sample-data.xlsx'),
  sampleExcelStudents: path.join(BASE_PATH, 'uploads', 'students-data.xlsx'),
  
  // Sample Test Files - CSV
  sampleCSV: path.join(BASE_PATH, 'uploads', 'sample-data.csv'),
  sampleCSVUsers: path.join(BASE_PATH, 'uploads', 'users-data.csv'),
  
  // Sample Test Files - PDF (for download testing)
  // Note: Create actual PDF files manually or use a PDF library
  samplePDF: path.join(BASE_PATH, 'uploads', 'sample-document.pdf'),
  
  // Test Data
  testExcel: path.join(BASE_PATH, 'test-data', 'test-data.xlsx'),
  testCSV: path.join(BASE_PATH, 'test-data', 'test-data.csv'),
};

module.exports = FILE_PATHS;
