
import { test, expect } from '../../fixtures/Page_setup';
//import { runTask } from '../../utils/taskRunner';
import { runTask, highlightClicks } from '../../utils/taskRunner';

test('Partner MGT', async ({ page }) => {

    await highlightClicks(page);
    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    //BA Dashbooard
    await runTask(page, 'Partner Management', async () => {
        await page.getByText('Partner Management', { exact: true }).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('All SSO agents', { exact: true })).toBeVisible();
    });

    await runTask(page, 'ALL app', async () => {
        await page.getByText('All applications', { exact: true }).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('All statuses', { exact: true })).toBeVisible();
        
    });

    await runTask(page, 'Reverification', async () => {
        await page.getByText('BA Dashboard').click();
        await page.getByText('All re-verifications').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Filter applications', { exact: true })).toBeVisible();
    });

    await runTask(page, 'SSO', async () => {
        await page.getByText('BA Dashboard').click();
        await page.getByText('All SSO agents').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Full name', { exact: true })).toBeVisible();
    });

    //centralized onboarding

     await runTask(page, 'External onboarding', async () => {
        await page.getByText('Centralized Onboarding').click();
        await page.getByText('External Onboarding').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Select user hierarchy', { exact: true })).toBeVisible();
    });


     await runTask(page, 'Internal onboarding', async () => {
        await page.getByText('Internal Onboarding').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Select user hierarchy', { exact: true })).toBeVisible();
    });


     await runTask(page, 'Partner onboarding', async () => {
        await page.getByText('Partner Onboarding').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Select Onboarding Type', { exact: true })).toBeVisible();
    });


    //VIEW

     await runTask(page, 'View', async () => {
        await page.getByText('View', { exact: true }).click();
        await expect(page.getByText('Internal User', { exact: true })).toBeVisible();
        await page.getByText('Internal User', { exact: true }).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Full Name', { exact: true })).toBeVisible();
    });


     await runTask(page, 'Distributor channel', async () => {
        await page.getByText('Distributor Channel', { exact: true }).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Application Number', { exact: true })).toBeVisible();
    });


     await runTask(page, 'External User', async () => {
        await page.getByText('External Users', { exact: true }).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Full Name', { exact: true })).toBeVisible();
    });


    //CHANNEL AND ROLES

     await runTask(page, 'Channel & roles', async () => {
        await page.getByText('Channels & Roles', { exact: true }).click();
        await page.getByText('Channel Management', { exact: true }).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Create New Classification', { exact: true })).toBeVisible();
    });


     await runTask(page, 'Role management', async () => {
        await page.getByText('Role Management', { exact: true }).click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Agent ID', { exact: true })).toBeVisible();
    });


    //DSA DSP Dashboard

     await runTask(page, 'DSA DSP Dashboard', async () => {
        await page.getByText('DSA DSP Dashboard').click();
        await expect(page.getByText('Created applications', { exact: true })).toBeVisible();
    });
 
    await runTask(page, 'Created applications', async () => {
        await page.getByText('Created applications').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Application ID', { exact: true })).toBeVisible();
        
    });


    await runTask(page, 'pending applications', async () => {
        await page.getByText('DSA DSP Dashboard').click();
        await page.waitForTimeout(1000);
        await page.getByText('Pending applications').click();
        await page.waitForTimeout(500);
        await expect(page.getByText('Application ID', { exact: true })).toBeVisible();
        
    });


    await runTask(page, 'pending on G2', async () => {
        await page.getByText('DSA DSP Dashboard').click();
        await page.waitForTimeout(500);
        await page.getByText('Pending on G2').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Application ID', { exact: true })).toBeVisible();
        
    });


    await runTask(page, 'pending migratons', async () => {
        await page.getByText('DSA DSP Dashboard').click();
        await page.waitForTimeout(500);
        await page.getByText('Pending migration').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Application ID', { exact: true })).toBeVisible();
        
    });


    await runTask(page, 'Frozen applications', async () => {
        await page.getByText('DSA DSP Dashboard').click();
        await page.waitForTimeout(500);
        await page.getByText('Frozen applications').click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Application ID', { exact: true })).toBeVisible();
        
    });


    await runTask(page, 'Mapping and remapping', async () => {
        await page.getByText('DSA DSP Dashboard').click();
        await page.waitForTimeout(500);
        const card = page.locator('div.flex-1.p-5')
        .filter({ hasText: 'Mapping and remapping' });

        await card.click();
        await page.waitForTimeout(1000);
        await expect(page.getByText('Merchant short Code', { exact: true })).toBeVisible();
        
    });
});

