
import { test, expect } from '../../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../../utils/taskRunner';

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
        await page.getByText('Transfer Types').click();
        await expect(page.getByText('Actions', { exact: true })).toBeVisible();
        await page.locator('button[aria-label^="Edit"]').nth(0).click();
        await page.waitForTimeout(2000)
    });
});
