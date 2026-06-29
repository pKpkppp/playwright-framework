# Quick Start Guide - File Upload & Download Testing

## ⚡ 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
npm install xlsx
```

### 2. Check Your Folders
```
✅ uploads/          - Ready for test files
✅ downloads/        - Auto-created for downloaded files
✅ test-data/        - Auto-created for dynamic files
```

### 3. Run Sample Test
```bash
npx playwright test "File Upload Download"
```

---

## 🚀 Common Tasks

### Task 1: Upload Excel File to Website
```javascript
import { FileHandling } from '../pages/fileHandling';

test('Upload file', async ({ page }) => {
  const fileHandler = new FileHandling(page);
  
  const filePath = fileHandler.getUploadPath() + '/students-data.xlsx';
  await fileHandler.uploadFile(filePath, 'input[type="file"]');
  
  await page.click('button:has-text("Submit")');
});
```

### Task 2: Download and Verify File
```javascript
test('Download file', async ({ page }) => {
  const fileHandler = new FileHandling(page);
  
  await fileHandler.downloadFileAndVerify(
    'a:has-text("Download Excel")',
    'xlsx'
  );
  
  expect(fileHandler.fileExists('downloaded-file.xlsx')).toBe(true);
});
```

### Task 3: Read Excel Data
```javascript
test('Read Excel data', async ({ page }) => {
  const fileHandler = new FileHandling(page);
  
  const filePath = fileHandler.getUploadPath() + '/students-data.xlsx';
  const data = fileHandler.readExcelFile(filePath);
  
  console.log(data); // Array of objects
});
```

### Task 4: Create Test Data on the Fly
```javascript
test('Create and upload test file', async ({ page }) => {
  const fileHandler = new FileHandling(page);
  
  const testData = [
    { Name: 'Test User', Email: 'test@example.com' },
  ];
  
  const filePath = fileHandler.createTestExcelFile(
    'test-data.xlsx',
    testData,
    'uploads'
  );
  
  await fileHandler.uploadFile(filePath, 'input[type="file"]');
});
```

---

## 📂 File Structure Reference

```
uploads/
  ├── README.md                    # Full documentation
  ├── sample-data.xlsx             # Sample Excel file
  ├── students-data.xlsx           # Student records
  ├── students-data.csv            # Student records (CSV)
  ├── users-data.xlsx              # User records
  └── users-data.csv               # User records (CSV)

downloads/
  └── (files downloaded in tests)

config/
  └── filePaths.js                 # Path configuration

pages/
  └── fileHandling.js              # File utilities class
```

---

## 🎯 API Reference - FileHandling Class

### Upload Methods
```javascript
fileHandler.uploadFile(filePath, selector)
fileHandler.uploadMultipleFiles([file1, file2], selector)
```

### Download Methods
```javascript
fileHandler.downloadFile(selector, fileName)
fileHandler.downloadFileAndVerify(selector, expectedType)
```

### Excel Methods
```javascript
fileHandler.readExcelFile(filePath, sheetName)
fileHandler.getExcelSheetNames(filePath)
fileHandler.getExcelCellValue(filePath, sheetName, cellAddress)
```

### File Creation
```javascript
fileHandler.createTestExcelFile(fileName, data, 'uploads')
fileHandler.createTestCSVFile(fileName, data, 'uploads')
```

### Verification Methods
```javascript
fileHandler.fileExists(fileName)
fileHandler.getFileSize(fileName)
fileHandler.getDownloadedFiles()
fileHandler.clearDownloads()
```

### Path Methods
```javascript
fileHandler.getDownloadPath()
fileHandler.getUploadPath()
fileHandler.getTestDataPath()
```

---

## ⚙️ Configuration

**Playwright Config** (`playwright.config.js`):
```javascript
use: {
  acceptDownloads: true,      // ✅ Enable downloads
  video: 'retain-on-failure', // ✅ Record on failure
  screenshot: 'only-on-failure', // ✅ Screenshot on failure
}
```

**File Paths** (`config/filePaths.js`):
```javascript
FILE_PATHS = {
  downloads: '/path/to/downloads',
  uploads: '/path/to/uploads',
  testData: '/path/to/test-data',
}
```

---

## 🧪 Run Tests

```bash
# Run all file tests
npx playwright test "File Upload Download"

# Run with UI
npx playwright test --ui

# Run specific test
npx playwright test -g "Should upload Excel"

# Debug mode
npx playwright test --debug

# Show report
npx playwright show-report
```

---

## 💡 Pro Tips

### 1. Use UI Mode for Development
```bash
npx playwright test --ui
```
Better for:
- Visual debugging
- Step-by-step execution
- Selector inspection

### 2. Check Downloaded Files
```javascript
const files = fileHandler.getDownloadedFiles();
console.log('Downloaded:', files);
```

### 3. Verify Excel Data Before Upload
```javascript
const data = fileHandler.readExcelFile(filePath);
console.log('Data:', data);
expect(data[0].Name).toBe('John Doe');
```

### 4. Create Dynamic Test Files
```javascript
const dynamicData = generateTestData(); // Your function
fileHandler.createTestExcelFile('dynamic.xlsx', dynamicData, 'uploads');
```

### 5. Use Absolute File Paths
```javascript
// Good ✅
const filePath = fileHandler.getUploadPath() + '/file.xlsx';

// Risky ❌
const filePath = 'uploads/file.xlsx';
```

---

## 🐛 Quick Fixes

| Error | Fix |
|-------|-----|
| "File not found" | Check file exists in uploads/ |
| "Download not working" | Verify acceptDownloads: true |
| "Excel read error" | Install XLSX: npm install xlsx |
| "Selector not found" | Inspect element with devtools |

---

## 📞 Need Help?

1. **Read**: `FILE_UPLOAD_DOWNLOAD_SETUP.md` (full guide)
2. **Check**: `uploads/README.md` (detailed documentation)
3. **Review**: `tests/File Upload Download.spec.js` (examples)
4. **Debug**: `npx playwright test --debug`

---

**Happy Testing! 🎉**
