
/*import { test, expect } from '../../fixtures/Page_setup';
test('DSA', async({browser, page})=>
{

await page.goto("http://safaricom-partnerhub.sd.safaricomlab.net/merchant-onboarding/partner");
await page.waitForTimeout(1000)


await  page.getByText('Select Onboarding Type').click();
await page.getByText('partner HO', { exact: true }).click();
await expect(page.getByText('Select Business Title', { exact: true })).toBeVisible();
await page.getByRole('combobox', {
    name: 'Select Business Title',
    exact: true
}).click();
//test data

await page.getByPlaceholder('Enter First Name').fill('Amanuel');
await page.getByPlaceholder('Enter Fathers Name').fill('Amanuel');
await page.getByPlaceholder('Enter GrandFathers Name').fill('Amanuel');
await page.getByPlaceholder('Enter Contact Number').fill('Amanuel');
//await page.getByPlaceholder('Select Preferred Language').fill('Amanuel');
await page.getByPlaceholder('Enter ID number').fill('Amanuel');
await page.getByPlaceholder('Enter Email').fill('Amanuel');
await page.getByText('Fetch Details', { exact: true }).click();
await page.waitForTimeout(2000)
await page.getByText('Continue').click();
//await page.waitForTimeout(2000)

await page.getByPlaceholder('e.g., 71X XXX XXX').fill('700450004');
await page.getByRole('button', {
    name: 'Fetch EKYC',
    exact: true
}).click();
await page.waitForTimeout(2000)
await page.getByText('Continue').click();

//await page.waitForTimeout(2000)


await page.getByRole('combobox').nth(0).click();
await page.getByRole('option', { name: 'Central', exact: true }).click();

await page.getByRole('combobox').nth(1).click();
await page.getByRole('option', { name: 'Adama', exact: true }).click();


await page.getByRole('combobox').nth(2).click();
await page.getByRole('option', { name: 'Adama Mebrat', exact: true }).click();
await page.waitForTimeout(2000)


await page.getByText('Continue').click();
await page.waitForTimeout(2000)
})*/