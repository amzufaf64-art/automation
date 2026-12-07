import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { distributorChannelData } from '../../test_data/Modify users/distributor_channel';


test('distributor channel', async ({ page }) => {

    // ==================================================
    // 1. INITIAL PAGE SETUP
    // ==================================================

    // Enable visual highlighting whenever an element is clicked
    await highlightClicks(page);

    // Open the PartnerHub dashboard
    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/merchant-onboarding/dashboard'
    );

    // Allow the dashboard to load
    await page.waitForTimeout(2000);

    // Expand or collapse the sidebar
    await page.getByRole('button', { name: 'Toggle Sidebar' }).click();


    // ==================================================
    // 2. NAVIGATE Distributor Channel
    // ==================================================

    await runTask(page, 'View', async () => {

        // Open the View section
        await page.getByText('View', { exact: true }).click();

        // Verify that Distributor Channel is available
        await expect(
            page.getByText('Distributor Channel', { exact: true })
        ).toBeVisible();

        // Navigate to Distributor Channel
        await page.getByText('Distributor Channel', { exact: true }).click();

        // Wait for the Distributor Channel page to load
        await page.waitForTimeout(2000);

        // Verify that the user table is displayed


        await page.getByRole('radio', { name: 'Distributor Channel', exact: true }).click();
        // Row to edit (set in test_data/edit_user_data.ts, 0 is the first table row)
        const rowIndex = distributorChannelData.rowIndex;

        // Locate the target row using its table-row attribute
        const targetRow = page.locator('tr[data-slot="table-row"]').nth(rowIndex);

        // Open the action menu for the selected user
        await targetRow.locator(
            'button[data-slot="dropdown-menu-trigger"]'
        ).click();


        // ==================================================
        // 4. OPEN THE EDIT FORM
        // ==================================================

        // Select Edit from the dropdown menu
        await page.getByRole('menuitem', {
            name: 'Edit',
            exact: true
        }).click();

        await page.locator('#email').clear();
        await page.locator('#email').fill(distributorChannelData.email);
        // Submit the username for verification
        await page.getByRole('button', { name: 'Validate', exact: true }).click();


        const dialog = page.locator('[role="dialog"]');

        await dialog.locator('button[data-slot="select-trigger"]').nth(0).click();
        await page.getByRole('option', { name: distributorChannelData.region, exact: true }).click();
        await dialog.locator('button[data-slot="select-trigger"]').nth(1).click();
        await page.getByRole('option', { name: distributorChannelData.town, exact: true }).click();
        await dialog.locator('button[data-slot="select-trigger"]').nth(2).click();
        await page.getByRole('option', { name: distributorChannelData.subLocation, exact: true }).click();
        //await page.getByRole('button', { name: 'Update', exact: true }).click();


    });

});
