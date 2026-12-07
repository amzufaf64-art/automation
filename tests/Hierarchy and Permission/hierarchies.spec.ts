
import { test, expect } from '../../fixtures/Page_setup';
import { highlightClicks } from '../../utils/taskRunner';
import { hierarchiesData } from '../../test_data/Hierarchy and Permission/hierarchies_data';

test('hierarchies',  async ({ page }) => {

    await highlightClicks(page);

    const taskFailures: string[] = [];

    // Execute each task independently
    const runIndependentTask = async (taskName: string, action: () => Promise<void>) => {
        console.log(`\nStarting task: ${taskName}`);

        try {
            await action();
            console.log(`SUCCESS: ${taskName}`);
        } catch (error) {
            taskFailures.push(taskName);
            console.error(`FAILED: ${taskName}`, error);
        } finally {
            // Close any remaining open dialogs
            for (let i = 0; i < 3; i++) {
                if (await page.getByRole('dialog').count() > 0 &&
                    await page.getByRole('dialog').last().isVisible().catch(() => false)) {
                    await page.keyboard.press('Escape');
                    await page.waitForTimeout(300);
                } else {
                    break;
                }
            }
        }
    };

    await page.goto(
        'http://safaricom-partnerhub.sd.safaricomlab.net/dashboard'
    );

    // Dashboard
    await runIndependentTask('dashboard', async () => {
        await expect(page.getByText('Commercial Trade App', { exact: true })).toBeVisible();
    });

    // Hierarchy and Permission navigation
    await runIndependentTask('Hierarchy and Permission', async () => {
        await page.getByRole('button', { name: 'Hierarchy and Permission', exact: true }).click();
        await page.getByText('Hierarchies').click();
        await page.waitForTimeout(1000);
    });

    // Hierarchy created
    await runIndependentTask('Hierarchies', async () => {
        await expect(page.getByText('Create hierarchy', { exact: true })).toBeVisible();
        await page.getByRole('button', { name: 'Create hierarchy', exact: true }).click();

        await page.getByLabel('Hierarchy name').fill(hierarchiesData.hierarchyName);

        await page.locator('button[data-slot="select-trigger"]')
            .filter({ hasText: 'Select parent hierarchy' }).click();

        await page.getByRole('option', {
            name: hierarchiesData.parentHierarchy,
            exact: true
        }).click();

        await page.locator('button[data-slot="select-trigger"]')
            .filter({ hasText: 'Select owner division' }).click();

        await page.getByRole('option', {
            name: hierarchiesData.ownerDivision,
            exact: true
        }).click();

        //await page.getByRole('button', { name: 'Create', exact: true }).click();

        await page.waitForTimeout(1000);
    });

    // Permission created
    await runIndependentTask('Permissions', async () => {
        await page.getByText('Permissions').nth(0).click();
        await page.waitForTimeout(1000);

        await expect(page.getByText('Create permission', { exact: true })).toBeVisible();

        await page.getByRole('button', {
            name: 'Create permission',
            exact: true
        }).click();

        await page.getByLabel('Permission name').fill(hierarchiesData.permissionName);

        //await page.getByRole('button', { name: 'Create', exact: true }).click();

        await page.waitForTimeout(1000);
    });

    // Assign permission
    await runIndependentTask('Assign Permissions', async () => {
        await page.getByText('Assign Permissions').click();

        await expect(page.getByText('Merchant Recrutiment Supervisor', {
            exact: true
        })).toBeVisible();

        await page.getByPlaceholder('Search hierarchies...', {
            exact: true
        }).fill(hierarchiesData.hierarchyName);

        await page.getByRole('button', {
            name: hierarchiesData.hierarchyName,
            exact: true
        }).click();

        await page.getByRole('button', {
            name: 'Add Permissions',
            exact: true
        }).click();

        await page.getByLabel('Filter permissions').fill(hierarchiesData.permissionInList);

        await page.getByRole('checkbox', {
            name: `Add ${hierarchiesData.permissionInList}`,
            exact: true
        }).click();

        await expect(page.getByRole('button', {
            name: 'Submit Add',
            exact: true
        })).toBeEnabled();

        //await page.getByRole('button', { name: 'Submit Add', exact: true }).click();

        await page.waitForTimeout(2000);
    });

    // Assign and create domain
    await runIndependentTask('Hierarchy and Domains', async () => {
        await page.getByText('Hierarchy and Domains').click();

        await expect(page.getByText('Desalegn Test2', {
            exact: true
        })).toBeVisible();

        await page.getByPlaceholder('Search hierarchies...', {
            exact: true
        }).fill(hierarchiesData.hierarchyName);

        await page.getByRole('button', {
            name: hierarchiesData.hierarchyName,
            exact: true
        }).click();

        await page.getByRole('button', {
            name: 'Add Domains',
            exact: true
        }).click();

        await page.getByLabel('Filter unassigned domains').fill(hierarchiesData.domain);

        await page.getByRole('checkbox', {
            name: `Add ${hierarchiesData.domain}`,
            exact: true
        }).click();

        await expect(page.getByRole('button', {
            name: 'Submit Add',
            exact: true
        })).toBeEnabled();

        //await page.getByRole('button', { name: 'Submit Add', exact: true }).click();
    });

    // Final test result
    console.log('\n========== TASK EXECUTION SUMMARY ==========');

    if (taskFailures.length > 0) {
        console.error('Failed tasks:', taskFailures);
        throw new Error(`The following tasks failed: ${taskFailures.join(', ')}`);
    }

    console.log('All tasks completed successfully.');

});
