import { Page, test, expect } from '@playwright/test';

// A soft assertion that fails with OUR message, so the report shows the real error of the
// failed task (and not extra "expect(received).toBe(expected)" text).
const taskExpect = expect.extend({
    toHaveNoFailedTasks(taskName: string, reason: string) {
        return {
            pass: false,
            name: 'toHaveNoFailedTasks',
            message: () => `FAILED TASK: ${taskName}\n${reason}`,
        };
    },
});

export async function runTask(
    page: Page,
    taskName: string,
    action: () => Promise<void>
) {
    try {
        console.log(`\nStarting: ${taskName}`);

        // Give the task up to 30 seconds
        page.setDefaultTimeout(30_000);

        // test.step makes every task its own line in the HTML and Allure reports
        // (green when it passes, red when it fails)
        await test.step(taskName, action);

        console.log(`SUCCESS: ${taskName}`);

    } catch (error) {
        console.log(`FAILED: ${taskName}`);

        console.log(
            error instanceof Error ? error.message : error
        );

        // Attach a screenshot of the page at the moment this task failed
        try {
            await test.info().attach(`FAILED - ${taskName}`, {
                body: await page.screenshot({ timeout: 10_000 }),
                contentType: 'image/png',
            });
        } catch { /* ignore screenshot problems */ }

        // Soft failure: the test is marked FAILED at the end and names this task,
        // but the remaining tasks still run. The original error text is kept, so the
        // Allure categories (Timeouts, Access denied, ...) keep working as before.
        const reason = (error instanceof Error ? error.message : String(error))
            .replace(/\u001b\[[0-9;]*m/g, '')   // remove terminal colors
            .slice(0, 2000);
        taskExpect.soft(taskName).toHaveNoFailedTasks(reason);
    }
}





export async function highlightClicks(page: Page) {
    await page.addInitScript(() => {
        document.addEventListener('mousedown', (e) => {
            const target = e.target as HTMLElement;
            if (!target) return;

            // nearest clickable item, so the box matches what you see
            const item = (target.closest(
                'button, a, [role="button"], [role="option"], [role="combobox"], [role="menuitem"], li, label, input'
            ) || target) as HTMLElement;

            // identify the item by its text (or tag/class if it has no text)
            const text = (item.innerText || item.getAttribute('aria-label') || '')
                .trim().replace(/\s+/g, ' ').slice(0, 60);
            const key = text || (item.tagName + '.' + String(item.className));

            // already highlighted before? then skip
            let seen: string[] = [];
            try { seen = JSON.parse(sessionStorage.getItem('__clicked') || '[]'); } catch {}
            if (seen.includes(key)) return;
            seen.push(key);
            try { sessionStorage.setItem('__clicked', JSON.stringify(seen)); } catch {}

            const r = item.getBoundingClientRect();
            const isBig = r.width >= 600 || r.height >= 200;

            const left = isBig ? e.clientX - 25 : r.left - 2;
            const top = isBig ? e.clientY - 15 : r.top - 2;
            const width = isBig ? 50 : r.width + 4;
            const height = isBig ? 30 : r.height + 4;

            const box = document.createElement('div');
            box.style.cssText =
                `position:fixed;left:${left}px;top:${top}px;width:${width}px;height:${height}px;` +
                'border:3px solid red;background:rgba(255,0,0,0.15);border-radius:4px;' +
                'box-sizing:border-box;z-index:2147483647;pointer-events:none;' +
                'transition:opacity 0.2s;';

            document.documentElement.appendChild(box);
            setTimeout(() => { box.style.opacity = '0'; }, 100);
            setTimeout(() => box.remove(), 100);
        }, true);
    });
}


export async function waitForPageReady(page: Page, timeout = 15_000) {
    // page and its scripts/styles have loaded
    await page.waitForLoadState('domcontentloaded', { timeout }).catch(() => {});
    await page.waitForLoadState('load', { timeout }).catch(() => {});

    // no network requests still in progress
    await page.waitForLoadState('networkidle', { timeout }).catch(() => {});

    // no visible loading spinner or skeleton left on the page
    await page.waitForFunction(() => {
        const loaders = document.querySelectorAll(
            '.spinner, .loading, .loader, .skeleton, [role="progressbar"], [aria-busy="true"], .ant-spin, .mat-progress-spinner, .animate-spin'
        );
        return Array.from(loaders).every((el) => (el as HTMLElement).offsetParent === null);
    }, null, { timeout }).catch(() => {});
}