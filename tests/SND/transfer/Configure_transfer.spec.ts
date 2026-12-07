
import { test, expect } from '../../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../../utils/taskRunner';
// added comment

test('Transfer', async ({ page }) => {
    await highlightClicks(page);

    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    await runTask(page, 'SND', async () => {
        await page.getByText('SND', { exact: true }).click();
        await expect(page.getByText('Location', { exact: true })).toBeVisible();
        await page.waitForTimeout(2000)
    });

    await runTask(page, 'Transfers', async () => {
        await page.getByText('Transfers').click();
        await expect(page.getByText('Transfer Types', { exact: true })).toBeVisible();
        await page.getByText('Configure Type').click();
        await expect(page.getByText('Inventory rules', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
        await page.getByLabel('Transfer Name').fill('Test Transfer');
        await page.getByRole('combobox').filter({ hasText: 'Select source type' }).click();
        await page.getByRole('option', { name: 'Shop', exact: true }).click();
        await page.getByRole('combobox').filter({ hasText: 'Select destination type' }).click();
        await page.getByRole('option', { name: 'Shop', exact: true }).click();
        
       // First inventory item
await page.getByPlaceholder('Search inventory items').nth(0).click();
await page.getByPlaceholder('Search inventory items').nth(0)
    .pressSequentially('Ethiopia');

await page.getByRole('option', {
    name: 'Ethiopia Recharge Voucher 50 Batch 120 · EVC00050',
    exact: true
}).click();


// Second inventory item
await page.getByPlaceholder('Search inventory items').nth(1).click();
await page.getByPlaceholder('Search inventory items').nth(1).clear();
await page.getByPlaceholder('Search inventory items').nth(1)
    .pressSequentially('EVD');


await page.getByRole('option', {
    name: 'EVD Bluetooth Thermal Printer · ETD20137',
    exact: true
}).click();
    
    // Open role dropdown
await page.getByRole('combobox', { name: 'Select a role' }).click();

// Search for the role
await page.getByPlaceholder('Search roles...').click();
await page.getByPlaceholder('Search roles...')
    .pressSequentially('Admin');

// Select the role
await page.getByRole('option', {
    name: 'Distributor Admin',
    exact: true
}).click();
await page.getByRole('button', { name: 'Add', exact: true }).click();
await page.getByRole('button', { name: 'Submit', exact: true }).click();
await page.waitForTimeout(1000)
});

});
