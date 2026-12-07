
import dotenv from 'dotenv';
import { defineConfig, devices } from '@playwright/test';

dotenv.config();

export default defineConfig({

  testDir: './tests',

  // Clears the previous Allure results before each run (see scripts/clean-allure-results.js)
  globalSetup: './scripts/clean-allure-results.js',
  // Maximum time for one test
    timeout: 120_000,

    // Maximum time for expect assertions
    expect: {
        timeout: 30_000,
     },

  // Run one worker at a time
  workers: 1,

  // Retry failed tests
  retries: 1,

  // Terminal and HTML reports
  reporter: [
    ['list'],
    ['html', { open: 'always' }],

    // Allure: visual analytics (overview, suites, graphs, timeline, trend, failure categories).
    // Build and open it with: npm run allure
    ['allure-playwright', {
      resultsDir: 'allure-results',
      detail: true,
      suiteTitle: true,
      globalLabels: { epic: 'One Platform - Partner Hub' },
      environmentInfo: {
        Environment: 'OAT (lab)',
        'Base URL': 'http://safaricom-partnerhub.sd.safaricomlab.net',
        Browser: 'Chromium',
        Node: process.version,
        OS: process.platform,
      },
      // Groups failures by cause in the "Categories" tab
      categories: [
        { name: 'Environment / network problems', messageRegex: '.*(net::ERR_|ECONNREFUSED|ENOTFOUND|ETIMEDOUT).*', matchedStatuses: ['failed', 'broken'] },
        { name: 'Platform errors (5xx)', messageRegex: '.*(status 50\\d|503|Internal Server Error).*', matchedStatuses: ['failed', 'broken'] },
        { name: 'Access denied', messageRegex: '.*(access denied|forbidden|unauthori[sz]ed).*', matchedStatuses: ['failed', 'broken'] },
        { name: 'Timeouts (element or page not found in time)', messageRegex: '.*(Timeout|timed out).*', matchedStatuses: ['failed', 'broken'] },
        { name: 'Assertion failures (screen did not show what was expected)', messageRegex: '(?s)^(?!.*Timeout).*expect\\(.*', matchedStatuses: ['failed'] },
        { name: 'Product defects', matchedStatuses: ['failed'] },
        { name: 'Test defects', matchedStatuses: ['broken'] },
      ],
    }],
  ],

  use: {
    baseURL: 'http://safaricom-partnerhub.sd.safaricomlab.net',

  

    viewport: null,

   
    // Capture trace when a test is retried
    trace: 'on-first-retry',

    // Capture screenshot only when a test fails
    screenshot: 'only-on-failure',

    // Record video for every test
    video: 'on',

  },

  projects: [

    // Authentication setup
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },

    // Main automation project
    {
      name: 'chromium',
      use: {
        //...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
        //launchOptions: {
      //args: ['--start-maximized'],
    //},

     browserName: 'chromium',
        headless: false,
        launchOptions: {
            args: ['--start-maximized' , '--force-device-scale-factor=0.67'],
        },
        viewport: null,
      },
      dependencies: ['setup'],
      testIgnore: /auth\.setup\.js/,
    },

  ],

});
