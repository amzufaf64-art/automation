
import { test, expect } from '../../fixtures/Page_setup';
//import { runTask } from '../../utils/taskRunner';
import { runTask, highlightClicks } from '../../utils/taskRunner';

test('CTA', async ({ page }) => {
    await highlightClicks(page);

    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    await runTask(page, 'Commercial Trade App', async () => {
        await page.getByText('Commercial Trade App', { exact: true }).click();
        await expect(page.getByText('Onboarded Outlets', { exact: true })).toBeVisible();
    });

    await runTask(page, 'POS Outlet Management', async () => {
        await page.getByText('POS Outlet Management').click();
        await expect(page.getByText('Shop Name', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Shop Visit', async () => {
        await page.getByText('Shop Visit').click();
        await expect(page.getByText('Columns', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Configuration', async () => {
        await page.getByText('Configuration').click();
    });

    await runTask(page, 'Visit Sub Tasks', async () => {
        await page.getByText('Visit Sub Tasks').click();
        await expect(page.getByText('Active Visit Sub Tasks', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Categories', async () => {
        await page.getByText('Categories').click();
        await expect(page.getByText('Active Categories', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Channel Types', async () => {
        await page.getByText('Channel Types').click();
        await expect(page.getByText('Active Channel Types', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Visit Questionnaires', async () => {
        await page.getByText('Visit Questionnaires').click();
        await expect(page.getByText('Visibility', { exact: true })).toBeVisible();

    });

    await runTask(page, 'Question Answer', async () => {
        await page.getByText('Question Answer').click();
        await expect(page.getByText('Question Answers List', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Case management', async () => {
        await page.getByText('Case management').click();
        await expect(page.getByText('Cases List', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Reports', async () => {
        await page.getByText('Reports').click();
    });

    await runTask(page, 'CRM', async () => {
        await page.getByText('CRM').click();
        await expect(page.getByText('Columns', { exact: true })).toBeVisible();
    });

    await runTask(page, 'Business Till Update', async () => {
        await page.getByText('Business Till Update').click();
        await expect(page.getByText('Short Code', { exact: true })).toBeVisible();
    });

    await runTask(page, 'SMS Whitelist', async () => {
        await page.getByText('SMS Whitelist').click();
        await page.waitForTimeout(2000);
        await expect(page.getByText('Till Number', { exact: true })).toBeVisible();
    });

    await runTask(page, 'User Hierarchy', async () => {
        await page.getByText('User Hierarchy').click();
        await expect(page.getByText('Choose a distributor', { exact: true })).toBeVisible();
    });

    await runTask(page, 'DSA Mapping', async () => {
        await page.getByText('DSA Mapping').click();
        await expect(page.getByText('Mapping Approval', { exact: true })).toBeVisible();
    });

});
