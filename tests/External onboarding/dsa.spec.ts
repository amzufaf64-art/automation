
import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { dsaOnboardingData } from '../../test_data/External onboarding/dsa_onboarding_data';

test('DSA', async({browser, page})=>
{
await highlightClicks(page);

await page.goto("http://safaricom-partnerhub.sd.safaricomlab.net/merchant-onboarding/external-onboarding");
await page.waitForTimeout(1000)


await  page.getByText('Select user hierarchy').click();
await page.getByText(dsaOnboardingData.userHierarchy, { exact: true }).click();
await page.getByPlaceholder('e.g. SC-84920').fill(dsaOnboardingData.shortCode);
await page.getByText('Fetch Details', { exact: true }).click();
await expect(page.getByText('Fetched', { exact: true })).toBeVisible();
await page.getByText('Continue').click();
//await page.waitForTimeout(2000)

await page.getByPlaceholder('e.g., 71X XXX XXX').fill(dsaOnboardingData.phoneNumber);
await page.getByRole('button', {
    name: 'Fetch EKYC',
    exact: true
}).click();
await expect(page.getByText('Fetched', { exact: true })).toBeVisible();
//await page.waitForTimeout(2000)
await page.getByText('Continue').click();

//await page.waitForTimeout(2000)


await page.getByRole('combobox').nth(0).click();
await page.getByRole('option', { name: dsaOnboardingData.region, exact: true }).click();

await page.getByRole('combobox').nth(1).click();
await page.getByRole('option', { name: dsaOnboardingData.town, exact: true }).click();


await page.getByRole('combobox').nth(2).click();
await page.getByRole('option', { name: dsaOnboardingData.subLocation, exact: true }).click();
await page.waitForTimeout(2000)


await page.getByText('Continue').click();
await page.waitForTimeout(2000)
})