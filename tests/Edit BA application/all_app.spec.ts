import { test, expect } from '../../fixtures/Page_setup';
//import { runTask } from '../../utils/taskRunner';
import { runTask, highlightClicks } from '../../utils/taskRunner';
import { editBaApplicationData } from '../../test_data/Edit BA application/edit_ba_application_data';

test('Edit BA application', async ({ page }) => {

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
        await page.getByRole('button', { name: `View application ${editBaApplicationData.applicationNumber}`, exact: true }).click();
        await page.getByRole('button', { name: 'Edit', exact: true }).click();

        // Parent distributor
        await page.locator('#edit-distributor').click();
        await page.getByPlaceholder('Search parent distributor', { exact: true }).fill(editBaApplicationData.parentDistributor);
        await page.getByRole('option', { name: editBaApplicationData.parentDistributor, exact: true }).click();
        

        // Distributor branch shop
        await page.locator('#edit-distributorShop').click();
        await page.getByPlaceholder('Search distributor branch shop', { exact: true }).fill(editBaApplicationData.distributorShop);
        await page.getByRole('option', { name: editBaApplicationData.distributorShop, exact: true }).waitFor({ state: 'visible' });
        await page.getByRole('option', { name: editBaApplicationData.distributorShop, exact: true }).click();
        //await page.waitForTimeout(2000);

        // Division, region and cluster
        await page.locator('#edit-division').click();
        await page.getByRole('option', { name: editBaApplicationData.division, exact: true }).click();
        await page.locator('#edit-region').click();
        await page.getByRole('option', { name: editBaApplicationData.region, exact: true }).click();
        await page.locator('#edit-cluster').click();
        await page.getByRole('option', { name: editBaApplicationData.cluster, exact: true }).click();

        // Site
        await page.locator('#edit-site').click();
        await page.getByPlaceholder('Search site', { exact: true }).fill(editBaApplicationData.site);
        await page.getByRole('option', { name: editBaApplicationData.site, exact: true }).waitFor({ state: 'visible' });
        await page.getByRole('option', { name: editBaApplicationData.site, exact: true }).click();

        // RSM
        await page.locator('#edit-rsmUsername').click();
        await page.getByPlaceholder('Search rsm', { exact: true }).fill(editBaApplicationData.rsm);
        const rsmOption = page.getByRole('option', { name: editBaApplicationData.rsm, exact: true });
        await rsmOption.waitFor({ state: 'visible' });
        await rsmOption.click();

        // RAM
        await page.locator('#edit-ramUsername').click();
        await page.getByPlaceholder('Search ram', { exact: true }).fill(editBaApplicationData.ram);
        const ramOption = page.getByRole('option', { name: editBaApplicationData.ram, exact: true });
        await ramOption.waitFor({ state: 'visible' });
        await ramOption.click();

        // Coordinates
        await page.locator('#edit-latitude').clear();
        await page.locator('#edit-latitude').fill(editBaApplicationData.latitude);
        await page.locator('#edit-longitude').clear();
        await page.locator('#edit-longitude').fill(editBaApplicationData.longitude);

    });

})
