import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { externalUserEditData } from '../../test_data/Modify users/External_user';


test('External user edit', async ({ page }) => {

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
    // 2. NAVIGATE TO INTERNAL USER MANAGEMENT
    // ==================================================

    await runTask(page, 'View', async () => {

        // Open the View section
        await page.getByText('View', { exact: true }).click();

        // Verify that EXternal User is available
        await expect(
            page.getByText('External Users', { exact: true })
        ).toBeVisible();

        // Navigate to EXternal User management
        await page.getByText('External Users', { exact: true }).click();

        // Wait for the EXternal User page to load
        await page.waitForTimeout(2000);

        // Verify that the user table is displayed
        await expect(
            page.getByText('Full Name', { exact: true })
        ).toBeVisible();


        // ==================================================
        // 3. SELECT THE TARGET USER
        // ==================================================

        // Row to edit (set in test_data/edit_user_data.ts, 0 is the first table row)
        const rowIndex = externalUserEditData.rowIndex;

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


        // ==================================================
        // 5. SELECT USER DISTRIBUTION TYPE
        // ==================================================

        // Locate all dropdown fields in the edit form
        await page.locator('div.cursor-pointer.flex.items-center.justify-between').filter({ has: page.locator('svg.lucide-x') }).click();
        await page.getByPlaceholder('Search hierarchies...', { exact: true }).fill(externalUserEditData.userHierarchy);
        await page.locator('input[data-slot="input"][placeholder=""]').clear();
        await page.locator('input[data-slot="input"][placeholder=""]').fill(externalUserEditData.email);

        // Submit the username for verification
        await page.getByRole('button', { name: 'Verify' }).click();

        // Confirm that username verification was successful
        await expect(
            page.getByText('Verified', { exact: true })
        ).toBeVisible();


        // ==================================================
        // 7. UPDATE PHONE NUMBER AND FETCH EKYC
        // ==================================================

        // Locate the phone number input field
        const phoneInput = page.getByPlaceholder('e.g., 71X XXX XXX', {
            exact: true
        });

        // Ensure that the phone input is visible before interacting
        await phoneInput.waitFor({ state: 'visible' });

        // Clear the existing phone number
        await phoneInput.clear();

        // Enter the new phone number
        await phoneInput.fill(externalUserEditData.phoneNumber);

        // Request EKYC information
        await page.getByText('Fetch EKYC', { exact: true }).click();

        // Confirm that EKYC information was successfully fetched
        await expect(
            page.getByText('Fetched', { exact: true })
        ).toBeVisible();


        // ==================================================
        // 8. SELECT USER LOCATION
        // ==================================================

        // Select Region
        const dropdown = page.locator('button[data-slot="select-trigger"]');
        await dropdown.nth(1).click();

        await page.getByRole('option', {
            name: externalUserEditData.region,
            exact: true
        }).click();


        // Select Town
        await dropdown.nth(2).click();

        await page.getByRole('option', {
            name: externalUserEditData.town,
            exact: true
        }).click();


        // Select Sub-location
        await dropdown.nth(3).click();

        await page.getByRole('option', {
            name: externalUserEditData.subLocation,
            exact: true
        }).click();

    });

});
