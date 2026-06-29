import { test, expect } from '@playwright/test';

test.describe('Alerts Test', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoqa.com/frames');
    });

    test('frame1 heading text', async ({ page }) => {
        const frame1 = page.frameLocator('#frame1');
        await expect(frame1.locator('#sampleHeading')).toHaveText('This is a sample page');
    });

    test('frame2 heading text', async ({ page }) => {
        const frame2 = page.frameLocator('#frame2');
        await expect(frame2.locator('#sampleHeading')).toHaveText('This is a sample page');
    });

    test('frame count on page', async ({page}) => {
        await page.waitForSelector('#frame1');
        await page.waitForSelector('#frame2');
        
        const frames = page.frames();
        expect(frames.length).toBe(3);
    });

    test('frame1 is visible and has correct size', async ({page}) => {
        const frame1Elemnt = page.locator('#frame1');
        await expect(frame1Elemnt).toBeVisible();

        const width = await frame1Elemnt.getAttribute('width');
        const height = await frame1Elemnt.getAttribute('height');
        expect(width).toBe("500px");
        expect(height).toBe("350px");
    });

    test('frame2 is visible and has correct size', async ({page}) => {
        const frame2Elemnt = page.locator('#frame2');
        await expect(frame2Elemnt).toBeVisible();

        const width = await frame2Elemnt.getAttribute('width');
        const height = await frame2Elemnt.getAttribute('height');
        expect(width).toBe("100px");
        expect(height).toBe("100px");
    });

    test('frame1 has correct src attribute', async ({ page }) => {
        const frame1Element = page.locator('#frame1');
        const src = await frame1Element.getAttribute('src');
        expect(src).toContain('sample'); // adjust based on actual src you see in DevTools
    });

    test('frame2 has correct src attribute', async ({ page }) => {
        const frame2Element = page.locator('#frame2');
        const src = await frame2Element.getAttribute('src');
        expect(src).toContain('sample'); // adjust based on actual src you see in DevTools
    });
});