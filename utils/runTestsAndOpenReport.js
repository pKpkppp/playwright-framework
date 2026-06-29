const { spawnSync } = require('child_process');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const npxCommand = process.platform === 'win32' ? 'npx.cmd' : 'npx';

function runPlaywright(args) {
  return spawnSync(npxCommand, ['playwright', ...args], {
    cwd: rootDir,
    stdio: 'inherit',
    shell: false,
  });
}

console.log('Running all Playwright tests...');
const testResult = runPlaywright(['test']);

console.log('\nOpening Playwright HTML report in browser...');
const reportResult = runPlaywright(['show-report', 'reports/html']);

if (reportResult.error) {
  console.error(reportResult.error.message);
  process.exit(1);
}

process.exit(testResult.status || 0);