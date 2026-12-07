// Builds the Allure report from ./allure-results and opens it in the browser.
// It keeps the history of earlier reports, so the trend graphs fill up from the second run on.
//
//   npm run allure            build and open the report
//   npm run allure:generate   build only (for CI)
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const resultsDir = 'allure-results';
const reportDir = 'allure-report';
const shouldOpen = !process.argv.includes('--no-open');

if (!fs.existsSync(resultsDir)) {
  console.error('No allure-results folder yet. Run the tests first: npx playwright test');
  process.exit(1);
}

// 1. Carry the previous report's history over, so Allure can draw trends.
const previousHistory = path.join(reportDir, 'history');
const nextHistory = path.join(resultsDir, 'history');
if (fs.existsSync(previousHistory)) {
  fs.rmSync(nextHistory, { recursive: true, force: true });
  fs.cpSync(previousHistory, nextHistory, { recursive: true });
}

// 2. Build the report.
const generate = spawnSync('npx', ['allure', 'generate', resultsDir, '-o', reportDir, '--clean'], {
  stdio: 'inherit',
  shell: true,
});
if (generate.status !== 0) {
  console.error('\nCould not build the report. Allure needs Java 8 or newer. Check with: java -version');
  process.exit(generate.status ?? 1);
}

// 3. Open it (stop with Ctrl+C).
if (shouldOpen) {
  spawnSync('npx', ['allure', 'open', reportDir], { stdio: 'inherit', shell: true });
}
