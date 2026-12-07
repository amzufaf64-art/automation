// Runs once before the tests start. It removes the previous run's Allure results,
// so each report shows only the latest run. The history used for the trend graphs
// is kept in allure-report/ and is picked up again by `npm run allure`.
const fs = require('fs');

module.exports = async () => {
  fs.rmSync('allure-results', { recursive: true, force: true });
};
