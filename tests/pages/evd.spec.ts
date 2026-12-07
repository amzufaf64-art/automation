
import { test, expect } from '../../fixtures/Page_setup';
//import { runTask } from '../../utils/taskRunner';
import { runTask, highlightClicks } from '../../utils/taskRunner';

test('EVD Report', async ({ page }) => {
    await highlightClicks(page);

    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    await runTask(page, 'EVD Report', async () => {
        await page.getByText('EVD Report', { exact: true }).click();
        await expect(page.getByText('Voucher Sales Dashboard', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Report', async () => {
        await page.getByRole('link', {
    name: 'Report',
    exact: true
}).click();
        await expect(page.getByText('Voucher Sales Report', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Configuration', async () => {
        await page.getByText('Co').click();
        await expect(page.getByText('Current Configuration', { exact: true })).toBeVisible();
    });


});
