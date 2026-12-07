import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { addQuotaData } from '../../test_data/SND/Edit_quota';

test('Edit quota', async ({ page }) => {
    await highlightClicks(page);
    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/snd/dashboard'
    );
    await page.getByRole('button', { name: 'Toggle Sidebar' }).click();

    await runTask(page, 'Quota Adjustment', async () => {
        await page.getByText('Quota Adjustment').click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
        await page.getByRole('button', { name: 'Edit quota' }).first().click();
         await page.getByRole('combobox').nth(0).click();
        await page.getByRole('option', { name: addQuotaData.type, exact: true }).click();
        await page.getByRole('combobox').nth(1).click();
        await page.getByPlaceholder('Search dealer code...').fill(addQuotaData.dealerCodeSearch);
        await page.getByText(addQuotaData.dealerCodeOption, { exact: true }).click();
        await page.getByRole('combobox').nth(2).click();
        await page.getByPlaceholder('Search inventory name...').fill(addQuotaData.inventorySearch);
        await page.getByText(addQuotaData.inventoryOption, { exact: true }).click();
        await page.getByPlaceholder('Minimum Quota*').click();
        await page.getByPlaceholder('Minimum Quota*').clear();
        await page.getByPlaceholder('Minimum Quota*').fill(addQuotaData.minimumQuota);
        await page.getByPlaceholder('Maximum Quota*').click();
        await page.getByPlaceholder('Maximum Quota*').clear();
        await page.getByPlaceholder('Maximum Quota*').fill(addQuotaData.maximumQuota);
        await page.getByPlaceholder('Baseline Quota*').click();
        await page.getByPlaceholder('Baseline Quota*').clear();
        await page.getByPlaceholder('Baseline Quota*').fill(addQuotaData.baselineQuota);
        const datePickers = page.locator(
    'button[data-slot="popover-trigger"]:has(svg.lucide-calendar)'
);

await datePickers.first().click();
        //console.log(await page.locator('[role="dialog"]').last().evaluate(el => el.outerHTML));


        // Select date
        await page.locator(`[role="gridcell"][data-day="${addQuotaData.startDate.date}"] button`).click();

        // Select hour
        await page.getByRole('dialog').getByRole('button', { name: addQuotaData.startDate.hour, exact: true }).nth(0).click();

        // Select minute
        await page.getByRole('dialog').getByRole('button', { name: addQuotaData.startDate.minute, exact: true }).click();

        // Select AM or PM
        await page.getByRole('dialog').getByRole('button', { name: addQuotaData.startDate.period, exact: true }).click();
        await page.keyboard.press('Escape');


        await page.locator('button[data-slot="popover-trigger"]').last().click();
        // Select date
        await page.locator(`[role="gridcell"][data-day="${addQuotaData.endDate.date}"] button`).click();

        // Select hour
        await page.getByRole('dialog').getByRole('button', { name: addQuotaData.endDate.hour, exact: true }).nth(0).click();

        // Select minute
        await page.getByRole('dialog').getByRole('button', { name: addQuotaData.endDate.minute, exact: true }).click();

        // Select AM or PM
        await page.getByRole('dialog').getByRole('button', { name: addQuotaData.endDate.period, exact: true }).click();
        await page.keyboard.press('Escape');

        await page.getByRole('combobox').nth(3).click();
        await page.getByRole('option', { name: addQuotaData.status, exact: true }).click();
        //await page.getByRole('button', { name: 'Save', exact: true }).click();
        

    });



});
