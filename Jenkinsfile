pipeline {
  agent any

  parameters {
    string(name: 'BASE_URL', defaultValue: 'http://localhost:3000', description: 'Application URL for Playwright tests')
    string(name: 'TEST_GREP', defaultValue: 'Create University', description: 'Playwright test title filter. Default runs the Add University test')
    string(name: 'TEST_PATH', defaultValue: '', description: 'Optional Playwright test file path. Leave empty to use TEST_GREP or run all tests')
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

          if not "%TEST_PATH%"=="" (
            npx playwright test "%TEST_PATH%"
          ) else if not "%TEST_GREP%"=="" (
            npx playwright test --grep "%TEST_GREP%"
          ) else (
            npm test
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