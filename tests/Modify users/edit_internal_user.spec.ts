
import { test, expect } from '../../fixtures/Page_setup';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { editUserData } from '../../test_data/Modify users/internal_user';


test('Internal User edit', async ({ page }) => {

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

        // Verify that Internal User is available
        await expect(
            page.getByText('Internal User', { exact: true })
        ).toBeVisible();

        // Navigate to Internal User management
        await page.getByText('Internal User', { exact: true }).click();

        // Wait for the Internal User page to load
        await page.waitForTimeout(2000);

        // Verify that the user table is displayed
        await expect(
            page.getByText('Full Name', { exact: true })
        ).toBeVisible();


        // ==================================================
        // 3. SELECT THE TARGET USER
        // ==================================================

        // Specify the row to edit (1 represents the second table row)
        const rowIndex = editUserData.rowIndex;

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
        const dropdown = page.locator('button[data-slot="select-trigger"]');

        // Open the second dropdown and select Distribution TDR
        await dropdown.nth(1).click();

        await page.getByRole('option', {
            name: editUserData.userHierarchy,
            exact: true
        }).click();


        /*// ==================================================
        // 6. UPDATE AND VERIFY USERNAME
        // ==================================================

        // Locate the username input field (excluding the search field)
        const usernameInput = page.getByPlaceholder('username', {
            exact: true
        });

        // Clear the existing username
        await usernameInput.clear();

        // Verify that the username field is empty
        await expect(usernameInput).toHaveValue('');

        // Enter the new username
        await usernameInput.fill(editUserData.username);

        // Submit the username for verification
        await page.getByRole('button', { name: 'Verify' }).click();

        // Confirm that username verification was successful
        await expect(
            page.getByText('Verified', { exact: true })
        ).toBeVisible();
*/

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
        await phoneInput.fill(editUserData.phoneNumber);

        // Request EKYC information
        await page.getByText('Fetch EKYC', { exact: true }).click();

        // Confirm that EKYC information was successfully fetched
        await expect(
            page.getByText('Fetched', { exact: true })
        ).toBeVisible();


        // ==================================================
        // 8. SELECT USER LOCATION
        // ==================================================

        // Select Region: Central
        await dropdown.nth(2).click();

        await page.getByRole('option', {
            name: editUserData.region,
            exact: true
        }).click();


        // Select Town: Adama
        await dropdown.nth(3).click();

        await page.getByRole('option', {
            name: editUserData.town,
            exact: true
        }).click();


        // Select Sub-location: Adama Mebrat
        await dropdown.nth(4).click();

        await page.getByRole('option', {
            name: editUserData.subLocation,
            exact: true
        }).click();


        // ==================================================
        // 9. FINAL WAIT
        // ==================================================

        // Allow the page to settle after completing the selections
        await page.waitForTimeout(2000);

    });

});
