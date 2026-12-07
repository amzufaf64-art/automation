const { test: setup, expect } = require('@playwright/test');
const path = require('path');
const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  await page.goto('http://safaricom-partnerhub.sd.safaricomlab.net/auth/login');
  await page.locator('#username').fill(process.env.PH_USER);
  await page.locator('#password').fill(process.env.PH_PASS);
  await page.locator("[type='submit']").click();
  await expect(page.getByText('Multi-Factor Authentication', { exact: true })).toBeVisible();
//await page.waitForTimeout(1000)
  // your 4-box code step
  for (let i = 0; i < 4; i++) {
    await page.getByRole('textbox').nth(i).fill('1');
  }

  // wait for something that proves you're logged in (better than waitForTimeout)
  await expect(page.getByText('Partner Management', { exact: true })).toBeVisible();

  // save cookies + localStorage
  await page.context().storageState({ path: authFile });
});
