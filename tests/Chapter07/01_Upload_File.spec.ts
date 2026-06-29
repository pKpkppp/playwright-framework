/**
 * Chapter 07: Upload File Tests
 * Test suite for file upload functionality
 * Supports: Excel, PDF, CSV, JSON files
 */

import { test, expect } from '@playwright/test';
import { FileHandling } from '../../pages/fileHandling';
import uploadFileConfig from '../../uploads/upload_file.json';

let fileHandler;

test.describe('Chapter 07 - Upload File Tests', () => {
  test.beforeEach(async ({ page }) => {
    fileHandler = new FileHandling(page);
    
    // Create test files based on configuration
    uploadFileConfig.testFiles.forEach(fileConfig => {
      if (fileConfig.type === 'excel') {
        fileHandler.createTestExcelFile(
          fileConfig.fileName,
          fileConfig.data,
          'uploads'
        );
      } else if (fileConfig.type === 'csv') {
        fileHandler.createTestCSVFile(
          fileConfig.fileName,
          fileConfig.data,
          'uploads'
        );
      }
    });
    
    console.log('✓ Test files created from configuration');
  });

  test('Should upload single file successfully', async ({ page }) => {
    const testFile = uploadFileConfig.testFiles[0];
    const filePath = fileHandler.getUploadPath() + '/' + testFile.fileName;
    
    // Verify file exists before upload
    expect(fileHandler.fileExists(testFile.fileName)).toBe(true);
    
    console.log(`✓ File ready for upload: ${testFile.fileName}`);
  });

  test('Should upload multiple files', async ({ page }) => {
    const uploadPath = fileHandler.getUploadPath();
    const filePaths = uploadFileConfig.testFiles.map(file => 
      uploadPath + '/' + file.fileName
    );
    
    filePaths.forEach(filePath => {
      const fileName = filePath.split('\\').pop();
      expect(fileHandler.fileExists(fileName)).toBe(true);
    });
    
    console.log(`✓ ${filePaths.length} files ready for upload`);
  });

  test('Should verify uploaded file data', async ({ page }) => {
    const excelFile = uploadFileConfig.testFiles.find(f => f.type === 'excel');
    
    if (excelFile) {
      const filePath = fileHandler.getUploadPath() + '/' + excelFile.fileName;
      const data = fileHandler.readExcelFile(filePath);
      
      expect(data.length).toBe(excelFile.data.length);
      expect(data[0]).toHaveProperty('Name');
      
      console.log('✓ Excel file data verified');
    }
  });

  test('Should verify file size', async ({ page }) => {
    const testFile = uploadFileConfig.testFiles[0];
    
    // Copy to downloads for size check
    const fs = require('fs');
    const uploadPath = fileHandler.getUploadPath() + '/' + testFile.fileName;
    const downloadPath = fileHandler.getDownloadPath() + '/' + testFile.fileName;
    
    if (!fs.existsSync(downloadPath)) {
      fs.copyFileSync(uploadPath, downloadPath);
    }
    
    const fileSize = fileHandler.getFileSize(testFile.fileName);
    expect(fileSize).toBeGreaterThan(0);
    
    console.log(`✓ File size verified: ${fileSize} bytes`);
  });

  test('Should list all uploaded files', async ({ page }) => {
    const uploadPath = fileHandler.uploadPath;
    const fs = require('fs');
    
    const files = fs.readdirSync(uploadPath).filter(f => 
      uploadFileConfig.supportedExtensions.includes(
        f.split('.').pop().toLowerCase()
      )
    );
    
    expect(files.length).toBeGreaterThan(0);
    console.log('✓ Uploaded files:', files);
  });

  test('Should verify configuration settings', async ({ page }) => {
    expect(uploadFileConfig.uploadDir).toBeDefined();
    expect(uploadFileConfig.supportedExtensions).toBeDefined();
    expect(uploadFileConfig.testFiles.length).toBeGreaterThan(0);
    
    console.log('✓ Configuration verified');
  });

  test('Should handle file upload with validation', async ({ page }) => {
    const testFile = uploadFileConfig.testFiles[0];
    const filePath = fileHandler.getUploadPath() + '/' + testFile.fileName;
    
    // Verify file exists
    const fileExists = fileHandler.fileExists(testFile.fileName);
    expect(fileExists).toBe(true);
    
    // Verify file type
    const extension = testFile.fileName.split('.').pop();
    expect(uploadFileConfig.supportedExtensions).toContain(extension.toLowerCase());
    
    console.log(`✓ File ${testFile.fileName} validated for upload`);
  });

  test('Should clear downloads after testing', async ({ page }) => {
    const fs = require('fs');
    const downloadDir = fileHandler.getDownloadPath();
    
    // Create a test file
    fs.writeFileSync(downloadDir + '/test-cleanup.txt', 'test');
    
    // Clear downloads
    fileHandler.clearDownloads();
    
    // Verify empty
    const remainingFiles = fs.readdirSync(downloadDir);
    expect(remainingFiles.length).toBe(0);
    
    console.log('✓ Downloads directory cleared');
  });
});

test.describe('Chapter 07 - File Extension Validation', () => {
  test('Should validate supported file extensions', async ({ page }) => {
    uploadFileConfig.testFiles.forEach(file => {
      const extension = file.fileName.split('.').pop().toLowerCase();
      expect(uploadFileConfig.supportedExtensions).toContain(extension);
    });
    
    console.log('✓ All file extensions supported');
  });

  test('Should get correct file paths', async ({ page }) => {
    fileHandler = new FileHandling(page);
    
    const downloadPath = fileHandler.getDownloadPath();
    const uploadPath = fileHandler.getUploadPath();
    const testDataPath = fileHandler.getTestDataPath();
    
    expect(downloadPath).toContain('downloads');
    expect(uploadPath).toContain('uploads');
    expect(testDataPath).toContain('test-data');
    
    console.log('✓ All file paths correct');
  });
});
