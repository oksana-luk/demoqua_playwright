import { test, expect } from '@playwright/test';

test.describe('Alerts Test', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoqa.com/alerts');
    });

    test('Alert test', async ({ page }) => {
        page.on('dialog', async (dialog) => {
            console.log(dialog.message());
            expect(dialog.type()).toBe('alert');
            expect(dialog.message()).toBe('You clicked a button');
            await dialog.accept();// cliks OK
        });

        await page.locator('#alertButton').click();
    });

    test('Alert test with timer', async ({ page }) => {
        page.on('dialog', async (dialog) => {
            console.log(dialog.message());
            expect(dialog.type()).toBe('alert');
            expect(dialog.message()).toBe('This alert appeared after 5 seconds');
            await dialog.accept();
        });

        await page.locator('#timerAlertButton').click();
    });

    test('Alert test with Confirm OK', async ({ page }) => {
        page.on('dialog', async (dialog) => {
            console.log(dialog.message());
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toBe('Do you confirm action?');
            await dialog.accept();
            await expect(page.locator('#confirmResult')).toHaveText('You selected Ok');
        });

        await page.locator('#confirmButton').click();
    });

    test('Alert test with Confirm - Cancel', async ({ page }) => {
        page.on('dialog', async (dialog) => {
            console.log(dialog.message());
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toBe('Do you confirm action?');
            await dialog.dismiss();
            await expect(page.locator('#confirmResult')).toHaveText('You selected Cancel');
        });

        await page.locator('#confirmButton').click();
    });

    test('Alert test with Prompt', async ({ page }) => {
        page.on('dialog', async (dialog) => {
            console.log(dialog.message());
            expect(dialog.type()).toBe('prompt');
            expect(dialog.message()).toBe('Please enter your name');
            await dialog.accept('Oksana'); // fills the text field, then clicks OK
            
        });

        await page.locator('#promtButton').click();

        await expect(page.locator('#promptResult')).toHaveText('You entered Oksana');

    });

        test('Alert test with Prompt Cancel', async ({ page }) => {
        page.on('dialog', async (dialog) => {
            console.log(dialog.message());
            expect(dialog.type()).toBe('prompt');
            expect(dialog.message()).toBe('Please enter your name');
            await dialog.dismiss()
            
        });

        await page.locator('#promtButton').click();

        await expect(page.locator('#promptResult')).toBeHidden();

    });

    test('Alert test with Prompt - long text', async ({ page }) => {
        const longText = 'A'.repeat(500); // 500 characters

        page.on('dialog', async (dialog) => {
            expect(dialog.type()).toBe('prompt');
            await dialog.accept(longText);
        });

        await page.locator('#promtButton').click();

        await expect(page.locator('#promptResult')).toHaveText(`You entered ${longText}`);
    });
});