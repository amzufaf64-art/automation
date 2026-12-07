import { test as base, expect } from '@playwright/test';

export const test = base.extend({
    page: async ({ page }, use) => {

        /*// Set page zoom to 50%
        await page.addInitScript(() => {
            document.addEventListener('DOMContentLoaded', () => {
                document.body.style.zoom = '0.5';
            });
        });*/

        await use(page);
    },
});

export { expect };