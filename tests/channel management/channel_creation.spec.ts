import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { channelCreationData } from '../../test_data/channel management/channel_creation_data';


test('Partner MGT', async ({ page }) => {

    // ==================================================
    // 1. INITIAL PAGE SETUP
    // ==================================================

    // Enable visual highlighting whenever an element is clicked
    await highlightClicks(page);

    // Open the PartnerHub dashboard
    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/merchant-onboarding/dashboard'
    );
    await expect(page.getByText('All SSO agents', { exact: true })).toBeVisible();
    // Allow the dashboard to load
    //await page.waitForTimeout(2000);

    // Expand or collapse the sidebar
        await page.getByRole('button', { name: 'Toggle Sidebar' }).click();
        await runTask(page, 'Channel & roles', async () => {
        await page.getByText('Channels & Roles', { exact: true }).click();
        await page.getByText('Channel Management', { exact: true }).click();
        await page.waitForTimeout(1000);


        await expect(page.getByText('Create New Classification', { exact: true })).toBeVisible();
        await page.getByRole('button', {
        name: 'Create New Classification',
        exact: true }).click();
        await page.waitForTimeout(1000);
        const classificationName = page.locator('#name');
        await classificationName.waitFor({ state: 'visible' });
        await classificationName.fill(channelCreationData.classificationName);  
        await page.locator('button[data-slot="select-trigger"][aria-required="true"]').click();
        await page.getByRole('option', { name: channelCreationData.classificationType, exact: true }).click();
        await page.waitForTimeout(1000);
        /*await page.getByRole('button', { name: 'Save', exact: true }).click();



        //channe creation
        
        await page.locator('svg.lucide-plus').nth(4).click();
        await page.locator('#channelName').fill(channelCreationData.channelName);
        await page.locator('button[data-slot="select-trigger"][aria-required="true"]').click();
        await page.getByRole('option', { name: channelCreationData.channelType, exact: true }).click();
        await page.getByPlaceholder('Select short code(s)', { exact: true }).click();
        await page.getByRole('option', { name: channelCreationData.shortCode, exact: true }).click();
        await page.waitForTimeout(1000);
        await page.locator('button[data-slot="popover-trigger"]').nth(1).click();
        await page.getByRole('option', { name: channelCreationData.popoverOption, exact: true }).click();
        await page.locator('button[data-slot="switch"]').nth(0).click();
        await page.waitForTimeout(1000);
        await page.getByRole('button', { name: 'Save', exact: true }).click()




        //sub channlen creation

        await page.getByText(channelCreationData.classificationName, { exact: true }).locator('xpath=..').locator('svg.lucide-chevron-right').click();
        await page.getByText(channelCreationData.channelName, { exact: true }).locator('xpath=ancestor::div[contains(@class,"flex items-center gap-3")][1]').locator('xpath=..').locator('button:has(svg.lucide-plus)').click();
        await page.waitForTimeout(1000);
        await page.locator('#hierarchyName').fill(channelCreationData.hierarchyName);
        await page.locator('button[data-slot="select-trigger"]').filter({ hasText: 'Select level' }).click();
        await page.getByRole('option', { name: channelCreationData.hierarchyLevel, exact: true }).click();
        await page.locator('button[data-slot="popover-trigger"]').filter({ hasText: 'Select a module' }).click();
        await page.getByRole('option', { name: channelCreationData.module, exact: true }).click();
        await page.getByPlaceholder('Select action(s)', { exact: true }).click();
        await page.getByRole('option', { name: channelCreationData.action, exact: true }).click();
        await page.getByRole('button', { name: '+ Add File', exact: true }).click();
        await page.getByLabel('File Name').fill(channelCreationData.fileName);
        await page.locator('button[data-slot="checkbox"]').nth(0).click();
        await page.locator('button[data-slot="checkbox"]').nth(1).click();
        await page.getByRole('button', { name: 'Save', exact: true }).click()
        await page.waitForTimeout(2000); */
    })

});