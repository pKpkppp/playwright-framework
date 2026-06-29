# CI/CD Guide: Jenkins and Azure DevOps

This Playwright framework is already ready for CI/CD because `npm test` runs the test suite and `playwright.config.js` writes CI-friendly reports:

- HTML report: `reports/html`
- JUnit report: `reports/junit.xml`
- JSON report: `reports/results.json`
- Raw Playwright artifacts: `test-results/artifacts`
- Screenshots: `screenshots`

The config also reads these useful environment variables:

| Variable | Purpose | Example |
| --- | --- | --- |
| `CI` | Enables CI behavior such as retries and blocking `.only` tests | `true` |
| `BASE_URL` | Application URL used by Playwright | `https://qa.example.com` |
| `HEADLESS` | Browser mode. Keep `true` or unset in CI | `true` |
| `SLOW_MO` | Optional debug delay in milliseconds | `0` |

## Recommended CI Command

Use this command in Jenkins or Azure DevOps:

```bash
npm ci
npx playwright install --with-deps chromium
npm test
```

On Windows agents, use this instead of `--with-deps`:

```powershell
npm ci
npx playwright install chromium
npm test
```

## Jenkins Setup

Your Jenkins job configure page:

```text
http://127.0.0.1:7070/job/Test%20Pipeline/configure
```

Do not store the Jenkins username or password in this repository. Use the credentials only in the Jenkins login page or Jenkins Credentials manager.

### 1. Install Required Tools

On the Jenkins agent, install:

- Node.js 18 or newer
- Git
- Jenkins plugins:
  - Pipeline
  - Git
  - JUnit
  - HTML Publisher

### 2. Add Environment Variables

In Jenkins, configure these as pipeline environment variables or job parameters:

- `BASE_URL`: URL of the application under test
- `CI`: `true`
- `HEADLESS`: `true`

If your tests require usernames, passwords, tokens, or API keys, store them in Jenkins Credentials and inject them as environment variables. Do not hardcode secrets in test files.

### 3. Jenkinsfile Example

This repository now includes a `Jenkinsfile` in the root folder. In your Jenkins job, configure it like this:

1. Open `http://127.0.0.1:7070/job/Test%20Pipeline/configure`.
2. Under **Pipeline**, set **Definition** to **Pipeline script from SCM**.
3. Set **SCM** to **Git**.
4. Enter your repository URL.
5. Set **Branch Specifier** to your branch, for example `*/main` or `*/master`.
6. Set **Script Path** to `Jenkinsfile`.
7. Save the job.

The current Jenkinsfile is designed for a Windows Jenkins agent:

```groovy
pipeline {
  agent any

  parameters {
    string(name: 'BASE_URL', defaultValue: 'http://localhost:3000', description: 'Application URL for Playwright tests')
    string(name: 'TEST_PATH', defaultValue: '', description: 'Optional test file path. Leave empty to run all tests')
    choice(name: 'HEADLESS', choices: ['true', 'false'], description: 'Run browser in headless mode')
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        bat 'npm ci'
      }
    }

    stage('Install Playwright Browser') {
      steps {
        bat 'npx playwright install chromium'
      }
    }

    stage('Run Playwright Tests') {
      steps {
        bat '''
          set BASE_URL=%BASE_URL%
          set HEADLESS=%HEADLESS%

          if "%TEST_PATH%"=="" (
            npm test
          ) else (
            npx playwright test "%TEST_PATH%"
          )
        '''
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'reports/junit.xml'

      archiveArtifacts allowEmptyArchive: true, artifacts: '''
        reports/results.json,
        reports/html/**,
        screenshots/**,
        test-results/artifacts/**
      '''

      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'reports/html',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])
    }
  }
}
```

If your Jenkins agent is Linux, use this Jenkinsfile style instead:

```groovy
pipeline {
  agent any

  tools {
    nodejs 'NodeJS 18'
  }

  environment {
    CI = 'true'
    HEADLESS = 'true'
    BASE_URL = 'https://your-qa-url.example.com'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install') {
      steps {
        sh 'npm ci'
        sh 'npx playwright install --with-deps chromium'
      }
    }

    stage('Run Playwright Tests') {
      steps {
        sh 'npm test'
      }
    }
  }

  post {
    always {
      junit allowEmptyResults: true, testResults: 'reports/junit.xml'

      archiveArtifacts allowEmptyArchive: true, artifacts: '''
        reports/results.json,
        reports/html/**,
        screenshots/**,
        test-results/artifacts/**
      '''

      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'reports/html',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])
    }
  }
}
```

## Azure DevOps Setup

### 1. Create Pipeline

In Azure DevOps:

1. Go to **Pipelines**.
2. Select **New pipeline**.
3. Connect the Git repository.
4. Choose **Existing Azure Pipelines YAML file** or create a new one.

### 2. Add Pipeline Variables

Add these variables in the pipeline UI or variable group:

- `BASE_URL`: URL of the application under test
- `CI`: `true`
- `HEADLESS`: `true`

Store secrets in Azure DevOps secret variables or Azure Key Vault. Do not place secrets directly in YAML.

### 3. azure-pipelines.yml Example

Create `azure-pipelines.yml` in the repository root:

```yaml
trigger:
  branches:
    include:
      - main

pool:
  vmImage: ubuntu-latest

variables:
  CI: 'true'
  HEADLESS: 'true'
  BASE_URL: 'https://your-qa-url.example.com'

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '18.x'
    displayName: 'Install Node.js'

  - script: npm ci
    displayName: 'Install npm dependencies'

  - script: npx playwright install --with-deps chromium
    displayName: 'Install Playwright browsers'

  - script: npm test
    displayName: 'Run Playwright tests'

  - task: PublishTestResults@2
    condition: always()
    inputs:
      testResultsFormat: 'JUnit'
      testResultsFiles: 'reports/junit.xml'
      failTaskOnFailedTests: true
    displayName: 'Publish JUnit results'

  - task: PublishPipelineArtifact@1
    condition: always()
    inputs:
      targetPath: 'reports/html'
      artifact: 'playwright-html-report'
    displayName: 'Publish HTML report'

  - task: PublishPipelineArtifact@1
    condition: always()
    inputs:
      targetPath: 'test-results/artifacts'
      artifact: 'playwright-artifacts'
    displayName: 'Publish Playwright artifacts'

  - task: PublishPipelineArtifact@1
    condition: always()
    inputs:
      targetPath: 'screenshots'
      artifact: 'screenshots'
    displayName: 'Publish screenshots'
```

For a Windows hosted agent, change the pool and browser install step:

```yaml
pool:
  vmImage: windows-latest

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '18.x'

  - script: npm ci
  - script: npx playwright install chromium
  - script: npm test
```

## Running Only Selected Tests

You can run a specific test in CI by replacing `npm test` with one of these commands:

```bash
npx playwright test "tests/Add University.spec.js"
npx playwright test -g "Create University"
```

The included `Jenkinsfile` now defaults `TEST_GREP` to the Add University test title:

```text
Create University
```

To run it from Jenkins:

1. Open the Jenkins job.
2. Select **Build with Parameters**.
3. Keep `TEST_GREP` as `Create University`.
4. Keep `TEST_PATH` empty unless you want to run a specific file.
5. Set `BASE_URL` and `HEADLESS` as needed.
6. Start the build.

To run the full suite from the same Jenkins job, clear both `TEST_GREP` and `TEST_PATH` before starting the build.

For Azure DevOps or Jenkins parameters, pass a variable into the command:

```bash
npx playwright test --grep "$TEST_GREP"
```

## Report and Artifact Flow

After every CI run:

1. JUnit results from `reports/junit.xml` should be published as test results.
2. HTML report from `reports/html` should be published as a pipeline artifact or Jenkins HTML report.
3. Screenshots, videos, and traces from `screenshots` and `test-results/artifacts` should be archived for failed-test debugging.
4. JSON results from `reports/results.json` can be used for custom dashboards or notifications.

## Best Practices

- Keep `HEADLESS=true` in CI.
- Keep `workers: 1` if the application or test data cannot support parallel runs.
- Use `BASE_URL` for environment switching instead of editing test files.
- Keep login credentials and sensitive data in Jenkins Credentials, Azure DevOps secret variables, or Key Vault.
- Archive reports in `post` or `condition: always()` blocks so reports are available even when tests fail.
- Run CI on pull requests and on the main branch after merges.

## Quick Checklist

- Repository is pushed to GitHub, Azure Repos, Bitbucket, or another Git server.
- Jenkins or Azure DevOps has access to the repository.
- Node.js 18+ is installed on the agent.
- Pipeline runs `npm ci`.
- Pipeline installs Playwright Chromium.
- Pipeline runs `npm test`.
- Pipeline publishes `reports/junit.xml`.
- Pipeline archives `reports/html`, `screenshots`, and `test-results/artifacts`.