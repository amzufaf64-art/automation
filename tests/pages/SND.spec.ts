
import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';

test('SND', async ({ page }) => {
    await highlightClicks(page);

    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    await runTask(page, 'SND', async () => {
        await page.getByText('SND', { exact: true }).click();
        await expect(page.getByText('Location', { exact: true })).toBeVisible();
        await page.waitForTimeout(2000)
    });

    await runTask(page, 'Orders', async () => {
        await page.getByText('Orders').click();
        await expect(page.getByText('Purchase Order List', { exact: true })).toBeVisible();
        await page.getByText('Purchase Order List').click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });


       await runTask(page, 'Shipping Orders', async () => {
        await page.getByText('Shipping Orders').click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)

    });


    await runTask(page, 'Warehouse Reports', async () => {
        await page.getByText('Warehouse Reports').click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });

     await runTask(page, 'Warehouse Management', async () => {
        await page.getByText('Warehouse Management').nth(0).click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });


    await runTask(page, 'Quota Adjustment', async () => {
        await page.getByText('Quota Adjustment').click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });

    await runTask(page, 'Product Bundle Configuration', async () => {
        await page.getByText('Product Bundle Configuration').click();
        await expect(page.getByText('Action', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });

    await runTask(page, 'Transfers', async () => {
        await page.getByText('Transfers').click();
        await expect(page.getByText('Transfer Types', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Inventory', async () => {
        await page.getByText('Inventory').click();
        await expect(page.getByText('Columns', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });

    await runTask(page, 'Transfer Types', async () => {
        await page.getByText('Transfer Types').click();
        await expect(page.getByText('Actions', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });

    await runTask(page, 'My Transfers', async () => {
        await page.getByText('My Transfers').click();
        await expect(page.getByText('Actions', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });

    await runTask(page, 'Approvals', async () => {
        await page.getByText('Approvals').nth(0).click();
        await expect(page.getByText('Columns', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });

     await runTask(page, 'Configure Type', async () => {
        await page.getByText('Configure Type').click();
        await expect(page.getByText('Inventory rules', { exact: true })).toBeVisible();
        await page.waitForTimeout(1000)
    });


});
