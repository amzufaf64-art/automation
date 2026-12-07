//const { test } = require('@playwright/test');
import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { internalOnboardingData } from '../../test_data/Internal onboarding/internal_onboarding_data';

test('internal onboarding', async ({ page }) => {
  await highlightClicks(page);
  await page.goto('http://safaricom-partnerhub.sd.safaricomlab.net/merchant-onboarding/internal-onboarding');
  await page.waitForTimeout(1000) // change to the page you land on after login
  await page.getByText('Select user hierarchy').click();
  await page.getByText(internalOnboardingData.userHierarchy, { exact: true }).click();
  await page.getByText('Continue').click();
  await page.getByPlaceholder('Search by AD username, name or email...').fill(internalOnboardingData.adSearchText);
await page.getByText(internalOnboardingData.adUsername, { exact: true }).click();
  await expect(page.getByText('Change', { exact: true })).toBeVisible();
  await page.getByPlaceholder('e.g., 71X XXX XXX').fill(internalOnboardingData.phoneNumber);
  await page.getByText('Fetch EKYC', { exact: true }).click();
  await expect(page.getByText('Fetched', { exact: true })).toBeVisible();
  //await page.waitForTimeout(1000)
  await page.getByText('Continue', { exact: true }).click();
  await page.waitForTimeout(1000)
  await page.getByRole('combobox').nth(0).click();
  await page.getByRole('option', { name: internalOnboardingData.region, exact: true }).click();
  await page.getByRole('combobox').nth(1).click();
  await page.getByRole('option', { name: internalOnboardingData.town, exact: true }).click();
  await page.getByRole('combobox').nth(2).click();
  await page.getByRole('option', { name: internalOnboardingData.subLocation, exact: true }).click();
  await page.getByText('Add alternate location', { exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select region' }).nth(0).click();
  await page.getByRole('option', { name: internalOnboardingData.alternateRegion, exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select cluster' }).click();
  await page.getByRole('option', { name: internalOnboardingData.alternateCluster, exact: true }).click();
  await page.getByText('Continue').click();
});