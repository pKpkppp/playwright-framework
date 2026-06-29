const fs = require('fs');
const path = require('path');

class FrameworkReporter {
  constructor() {
    this.rootDir = process.cwd();
    this.startedAt = new Date();
    this.runId = this.startedAt.toISOString().replace(/[:.]/g, '-');
    this.results = [];
    this.logStream = null;
  }

  onBegin(config, suite) {
    this.ensureFolders();

    const logFile = path.join(this.rootDir, 'logs', `run-${this.runId}.log`);
    this.logStream = fs.createWriteStream(logFile, { flags: 'a' });
    this.writeLog(`Run started: ${this.startedAt.toISOString()}`);
    this.writeLog(`Total tests: ${suite.allTests().length}`);
    this.writeLog(`Workers: ${config.workers}`);
  }

  onStdOut(chunk, test) {
    this.writeLog(`${test ? test.title : 'process'} | stdout | ${chunk.toString().trimEnd()}`);
  }

  onStdErr(chunk, test) {
    this.writeLog(`${test ? test.title : 'process'} | stderr | ${chunk.toString().trimEnd()}`);
  }

  onTestEnd(test, result) {
    const title = test.titlePath().join(' > ');
    const record = {
      title,
      status: result.status,
      expectedStatus: test.expectedStatus,
      durationMs: result.duration,
      retry: result.retry,
      errors: result.errors.map(error => error.message),
      attachments: [],
    };

    for (const attachment of result.attachments) {
      const copiedPath = this.copyAttachment(test, attachment);
      if (copiedPath) {
        record.attachments.push(copiedPath);
      }
    }

    this.results.push(record);
    this.writeLog(`${result.status.toUpperCase()} | ${title} | ${result.duration}ms`);
  }

  async onEnd(result) {
    const endedAt = new Date();
    const summary = {
      runId: this.runId,
      startedAt: this.startedAt.toISOString(),
      endedAt: endedAt.toISOString(),
      status: result.status,
      total: this.results.length,
      passed: this.results.filter(test => test.status === 'passed').length,
      failed: this.results.filter(test => test.status === 'failed').length,
      skipped: this.results.filter(test => test.status === 'skipped').length,
      timedOut: this.results.filter(test => test.status === 'timedOut').length,
      interrupted: this.results.filter(test => test.status === 'interrupted').length,
      tests: this.results,
    };

    const summaryJson = path.join(this.rootDir, 'reports', `summary-${this.runId}.json`);
    const latestJson = path.join(this.rootDir, 'reports', 'latest-summary.json');
    fs.writeFileSync(summaryJson, JSON.stringify(summary, null, 2));
    fs.writeFileSync(latestJson, JSON.stringify(summary, null, 2));

    this.writeLog(`Run finished: ${endedAt.toISOString()}`);
    this.writeLog(`Status: ${result.status}`);
    this.writeLog(`Summary: ${summaryJson}`);

    if (this.logStream) {
      await new Promise(resolve => this.logStream.end(resolve));
    }
  }

  ensureFolders() {
    [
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
    ].forEach(folder => fs.mkdirSync(path.join(this.rootDir, folder), { recursive: true }));
  }

  copyAttachment(test, attachment) {
    if (!attachment.path || !fs.existsSync(attachment.path)) {
      return null;
    }

    const targetFolder = this.getAttachmentFolder(attachment);
    if (!targetFolder) {
      return null;
    }

    const extension = path.extname(attachment.path) || this.getExtension(attachment);
    const fileName = `${this.safeName(test.titlePath().join('-'))}-${this.runId}${extension}`;
    const targetPath = path.join(this.rootDir, targetFolder, fileName);

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.copyFileSync(attachment.path, targetPath);
    return path.relative(this.rootDir, targetPath);
  }

  getAttachmentFolder(attachment) {
    if (attachment.contentType === 'image/png' || attachment.name.toLowerCase().includes('screenshot')) {
      return 'screenshots';
    }

    if (attachment.contentType === 'video/webm' || attachment.name.toLowerCase().includes('video')) {
      return path.join('reports', 'videos');
    }

    if (attachment.name.toLowerCase().includes('trace')) {
      return path.join('reports', 'traces');
    }

    return null;
  }

  getExtension(attachment) {
    if (attachment.contentType === 'image/png') {
      return '.png';
    }

    if (attachment.contentType === 'video/webm') {
      return '.webm';
    }

    return '.zip';
  }

  safeName(value) {
    return value.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 120) || 'test';
  }

  writeLog(message) {
    if (this.logStream) {
      this.logStream.write(`${new Date().toISOString()} ${message}\n`);
    }
  }
}

module.exports = FrameworkReporter;