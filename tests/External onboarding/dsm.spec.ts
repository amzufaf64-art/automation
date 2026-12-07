import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { dsmOnboardingData } from '../../test_data/External onboarding/dsm_onboarding_data';


test('DSM', async({browser, page})=>
{
await highlightClicks(page);
await page.goto("http://safaricom-partnerhub.sd.safaricomlab.net/merchant-onboarding/external-onboarding");
await page.waitForTimeout(1000)

await page.getByText('Select user hierarchy').click();
await page.getByText(dsmOnboardingData.userHierarchy, { exact: true }).click();
await page.getByPlaceholder('e.g. SC-84920').fill(dsmOnboardingData.shortCode);
await page.getByText('Fetch Details', { exact: true }).click();
await page.waitForTimeout(2000)
await page.getByText('Continue').click();



await page.getByPlaceholder('email').fill(dsmOnboardingData.email);
await page.getByRole('button', {
    name: 'Verify',
    exact: true
}).click();

await page.getByPlaceholder('e.g., 71X XXX XXX').fill(dsmOnboardingData.phoneNumber);

await page.getByRole('button', {
    name: 'Fetch EKYC',
    exact: true
}).click();
await page.waitForTimeout(2000)
await page.getByText('Continue').click();
await page.waitForTimeout(2000)

await page.getByText('Create new Shortcode', {
    exact: true
}).click();

await page.getByText('Continue').click();

await page.getByRole('combobox').nth(0).click();
await page.getByRole('option', { name: dsmOnboardingData.region, exact: true }).click();

await page.getByRole('combobox').nth(1).click();
await page.getByRole('option', { name: dsmOnboardingData.town, exact: true }).click();


await page.getByRole('combobox').nth(2).click();
await page.getByRole('option', { name: dsmOnboardingData.subLocation, exact: true }).click();
await page.waitForTimeout(2000)


await page.getByText('Continue').click();
await page.waitForTimeout(2000)
});
