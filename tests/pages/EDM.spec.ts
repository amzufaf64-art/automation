
import { test, expect } from '../../fixtures/Page_setup';
//import { runTask } from '../../utils/taskRunner';
import { runTask, highlightClicks } from '../../utils/taskRunner';

test('EDM', async ({ page }) => {
    await highlightClicks(page);

    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    await runTask(page, 'EDM', async () => {
        await page.getByText('EDM', { exact: true }).click();
        await expect(page.getByText('Location', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Configuration', async () => {
        await page.getByText('MDM imports').click();
        await expect(page.getByText('Import history', { exact: true })).toBeVisible();
    });


       await runTask(page, 'Device Inventory', async () => {
        await page.getByText('Device Inventory').click();
        await expect(page.getByText('Export CSV', { exact: true })).toBeVisible();
    });


    await runTask(page, 'Transfers', async () => {
        await page.getByText('Transfers').click();
        await expect(page.getByText('Device transfers', { exact: true })).toBeVisible();
    });

     await runTask(page, 'Maintenance', async () => {
        await page.getByText('Maintenance').click();
        await expect(page.getByText('Service requests', { exact: true })).toBeVisible();
    });


});
