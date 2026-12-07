
import { test, expect } from '../../fixtures/Page_setup';
//import { runTask } from '../../utils/taskRunner';
import { runTask, highlightClicks } from '../../utils/taskRunner';
test('dashboard', async ({ page }) => {
    await highlightClicks(page);

    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    await runTask(page, 'dasboard', async () => {
        await expect(page.getByText('Commercial Trade App', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Users', async () => {
        await page.getByText('Users').click();
        await page.waitForTimeout(1000);
        //await expect(page.getByText('Create New User', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Hierarchy and Permission', async () => {
    await page.getByRole('button', { name: 'Hierarchy and Permission',exact: true
}).click();
        await page.waitForTimeout(1000);
        //await expect(page.getByText('Permissions', { exact: true })).toBeVisible();
    });


    await runTask(page, 'Hierarchies', async () => {
        await page.getByText('Hierarchies').click();
        //await page.waitForTimeout(1000);
        await expect(page.getByText('Create hierarchy', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Permissions', async () => {
        await page.getByText('Permissions').nth(0).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Create permission', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Hierarchy and Permission', async () => {
        await page.getByText('Assign Permissions').click();
        //await page.waitForTimeout(1000);
        await expect(page.getByText('Merchant Recrutiment Supervisor', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Hierarchy and Domains', async () => {
         await page.getByText('Hierarchy and Domains').click();
        await expect(page.getByText('Desalegn Test2', { exact: true })).toBeVisible();

    });


    await runTask(page, 'Configurations', async () => {
        await page.getByRole('button', { name: 'Configurations', exact: true }).click();
        await expect(page.getByText('Merchant Types', { exact: true })).toBeVisible();

    });

    await runTask(page, 'Merchant Types', async () => {
        await page.getByText('Merchant Types').click();
        await expect(page.getByText('Add Merchant Type', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Business Categories', async () => {
        await page.getByText('Business Categories').nth(0).click();
        await expect(page.getByText('Add Business Category', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Channel Classifications', async () => {
        await page.getByText('Channel Classifications').nth(0).click();
        await expect(page.getByText('Add Channel Classification', { exact: true })).toBeVisible();
    });


    await runTask(page, 'Security Settings', async () => {
        await page.getByText('Security Settings').click();
        await expect(page.getByText('Multi-Factor Authentication', { exact: true })).toBeVisible();
    });
});
