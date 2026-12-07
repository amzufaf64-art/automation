import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { pbcAddBundleData } from '../../test_data/SND/PBC_Add_bundle';

test('PBC Add bundle', async ({ page }) => {
    await highlightClicks(page);
    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/snd/dashboard'
    );
    await page.getByRole('button', { name: 'Toggle Sidebar' }).click();

    await runTask(page, 'Product Bundle Configuration', async () => {
        await page.getByText('Product Bundle Configuration').click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
        await page.getByRole('button', { name: 'Add Bundles', exact: true }).click();
        await page.getByPlaceholder('Select primary products').fill(pbcAddBundleData.primaryProduct);
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
        await page.getByPlaceholder('Select secondary products').fill(pbcAddBundleData.secondaryProductSearch);
        await page.getByRole('option', { name: pbcAddBundleData.secondaryProductOption, exact: true }).click();
        await page.getByRole('combobox').nth(2).click();
        await page.getByRole('option', { name: pbcAddBundleData.type, exact: true }).click();
        await page.getByPlaceholder('Select dealer codes').fill(pbcAddBundleData.dealerCode);
        await page.keyboard.press('ArrowDown');
        await page.keyboard.press('Enter');
        await page.getByRole('button', { name: 'MM/DD/YYYY hh:mm aa' }).nth(0).click();


        // Select date
        await page.locator(`[role="gridcell"][data-day="${pbcAddBundleData.startDate.date}"] button`).click();

        // Select hour
        await page.getByRole('dialog').getByRole('button', { name: pbcAddBundleData.startDate.hour, exact: true }).nth(0).click();

        // Select minute
        await page.getByRole('dialog').getByRole('button', { name: pbcAddBundleData.startDate.minute, exact: true }).click();

        // Select AM or PM
        await page.getByRole('dialog').getByRole('button', { name: pbcAddBundleData.startDate.period, exact: true }).click();
        await page.keyboard.press('Escape');


        await page.getByRole('button', { name: 'MM/DD/YYYY hh:mm aa' }).last().click();
        // Select date
        await page.locator(`[role="gridcell"][data-day="${pbcAddBundleData.endDate.date}"] button`).click();

        // Select hour
        await page.getByRole('dialog').getByRole('button', { name: pbcAddBundleData.endDate.hour, exact: true }).nth(0).click();

        // Select minute
        await page.getByRole('dialog').getByRole('button', { name: pbcAddBundleData.endDate.minute, exact: true }).click();

        // Select AM or PM
        await page.getByRole('dialog').getByRole('button', { name: pbcAddBundleData.endDate.period, exact: true }).click();
        await page.keyboard.press('Escape');
        await page.getByRole('combobox').last().click();
        await page.getByRole('option', { name: pbcAddBundleData.status, exact: true }).click();
        //await page.getByRole('button', { name: 'Add Bundle', exact: true }).click();


    });



});
