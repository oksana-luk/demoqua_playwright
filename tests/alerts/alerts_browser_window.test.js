import { test, expect } from '@playwright/test';

test.describe('Alerts Test', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://demoqa.com/browser-windows');
    });

  test('new tab opens with correct content', async ({ page, context }) => {
    const [newTab] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('#tabButton').click(),
    ]);

    await newTab.waitForLoadState();
    await expect(newTab.locator('#sampleHeading')).toHaveText('This is a sample page');
    await newTab.close();
  });

  test('new window opens with correct content', async ({ page, context }) => {
    const [newWindow] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('#windowButton').click(),
    ]);

    await newWindow.waitForLoadState();
    await expect(newWindow.locator('#sampleHeading')).toHaveText('This is a sample page');
    await newWindow.close();
  });

  test('new window message opens with correct message', async ({ page, context }) => {
    const [messageWindow] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('#messageWindowButton').click(),
    ]);

    await messageWindow.waitForLoadState();
    await expect(messageWindow.locator('body')).toContainText('Knowledge increases by sharing but not by saving');
    await messageWindow.close();
  });
});