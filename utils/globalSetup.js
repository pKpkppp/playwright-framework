const fs = require('fs');
const path = require('path');

const frameworkFolders = [
  'downloads',
  'fixtures',
  'logs',
  'reports',
  path.join('reports', 'html'),
  'screenshots',
  'storageState',
  'test-results',
  path.join('test-results', 'artifacts'),
  'uploads',
];

async function globalSetup() {
  const rootDir = process.cwd();

  for (const folder of frameworkFolders) {
    fs.mkdirSync(path.join(rootDir, folder), { recursive: true });
  }
}

module.exports = globalSetup;