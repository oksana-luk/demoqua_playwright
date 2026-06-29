const { test, expect } = require('@playwright/test');
import path from 'path';
import fs from 'fs';

test.describe('Elements Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/elements');
  });

  test.skip('Test Text Box', async ({ page }) => {

    const banner = page.locator('.ad-banner, iframe[id*="google_ads"]'); // adjust selector
    if (await banner.isVisible({ timeout: 3000 }).catch(() => false)) {
      await page.locator('.close-btn').click(); // find the X button selector
    }

    await page.getByRole('link', { name: 'Text Box' }).click();
    await page.locator('#userName-wrapper div').filter({ hasText: /^Full Name$/ }).click();
    await page.getByRole('textbox', { name: 'Full Name' }).click();
    await page.getByRole('textbox', { name: 'Full Name' }).fill('oksana');
    await expect(page.getByRole('textbox', { name: 'Full Name' })).toBeVisible();
    await page.getByRole('textbox', { name: 'name@example.com' }).click();
    await page.getByRole('textbox', { name: 'name@example.com' }).fill('oksana@oksana.com');
    await page.getByRole('textbox', { name: 'name@example.com' }).press('Enter');
    await expect(page.getByRole('textbox', { name: 'name@example.com' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Current Address' }).click();
    await page.getByRole('textbox', { name: 'Current Address' }).fill('adresse\nadresse\nadresse\n');
    await expect(page.getByRole('textbox', { name: 'Current Address' })).toBeVisible();
    await page.locator('#permanentAddress').click();
    await page.locator('#permanentAddress').fill('pazment paymant\nsjdkjsk\nsdlksld\n');
    await expect(page.locator('#permanentAddress')).toBeVisible();
    await page.getByRole('button', { name: 'Submit' }).click();
  });

  test.skip('Test Text Box clear', async ({ page }) => {

    const banner = page.locator('.ad-banner, iframe[id*="google_ads"]'); // adjust selector
    if (await banner.isVisible({ timeout: 3000 }).catch(() => false)) {
      await page.locator('.close-btn').click(); // find the X button selector
    }

    await page.getByRole('link', { name: 'Text Box' }).click();
    const input = page.getByRole('textbox', { name: 'Full Name' });
    input.fill('oksana');
    await expect(input).toHaveValue('oksana');
    input.clear();
    await expect(input).toHaveValue('');
    await expect(input).toBeEmpty();
    input.type('OKSANA chuff');
    await expect(input).toHaveValue(/oksana/i);
    await expect(input).not.toBeEmpty();
    const adresse = page.getByRole('textbox', { name: 'Current Address' });
    adresse.pressSequentially('123 Main St\nAnytown\nUSA', {delay: 100});
    await expect(adresse).toHaveValue('123 Main St\nAnytown\nUSA');
  });

    test.skip('Test Check Box', async ({ page }) => {

        const banner = page.locator('.ad-banner, iframe[id*="google_ads"]'); // adjust selector
        if (await banner.isVisible({ timeout: 3000 }).catch(() => false)) {
        await page.locator('.close-btn').click(); // find the X button selector
        }
                
        await page.getByRole('link', { name: 'Check Box' }).click();
        await page.locator('.rc-tree-switcher').click();
        const checkbox = page.getByRole('checkbox', { name: 'Select Home' });
        await checkbox.check();
        await expect(checkbox).toBeChecked();
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();

        await page.locator('.rc-tree-switcher.rc-tree-switcher_close').first().click();
        const checkbox2 = page.getByRole('checkbox', { name: 'Select Commands' });
        await checkbox2.check();
        await expect(checkbox2).toBeChecked();
        await expect(page.getByText('You have selected :')).toBeVisible();
        await expect(page.getByText('commands', { exact: true })).toBeVisible();
    });

    test.skip('Test Radio Button', async ({ page }) => {

        const banner = page.locator('.ad-banner, iframe[id*="google_ads"]'); // adjust selector
        if (await banner.isVisible({ timeout: 3000 }).catch(() => false)) {
        await page.locator('.close-btn').click(); // find the X button selector
        }

        await page.getByRole('link', { name: 'Radio Button' }).click();
        const radioYes = page.getByRole('radio', { name: 'Yes' });
        radioYes.check();
        await expect(radioYes).toBeChecked();
        const radioImpressive = page.getByRole('radio', { name: 'Impressive' });
        const radioNo = page.getByRole('radio', { name: 'No' });
        radioImpressive.check();
        await expect(radioImpressive).toBeChecked();
        await expect(radioYes).not.toBeChecked();

        await expect(radioNo).toBeDisabled();
    });


        test.skip('Test Web Table', async ({ page }) => {
        // await page.pause();

        const table = page.locator('table');
        const tableBody = page.locator('table tbody');
        const firstRow = page.locator('table tbody tr').nth(0);        // first row (0-indexed)
        const cell = page.locator('table tbody tr').nth(0).locator('td').nth(0);
        await expect(cell).toHaveText('Cierra');
        await expect(firstRow.locator('td').nth(1)).toHaveText('Vega');
        await expect(firstRow.locator('td').nth(2)).toHaveText('39');
        await expect(firstRow.locator('td').nth(3)).toHaveText('cierra@example.com');
        await expect(firstRow.locator('td').nth(4)).toHaveText('10000');
        await expect(firstRow.locator('td').nth(5)).toHaveText('Insurance');
        await expect(page.locator('table tbody')).toHaveCount(1);
        await expect(page.locator('table tbody tr')).toHaveCount(3);

        await page.getByRole('button', { name: 'Add' }).click();
        await page.getByRole('textbox', { name: 'First Name' }).click();
        await page.getByRole('textbox', { name: 'First Name' }).fill('oksana');
        await page.getByRole('textbox', { name: 'Last Name' }).click();
        await page.getByRole('textbox', { name: 'Last Name' }).fill('chuf');
        await page.getByRole('textbox', { name: 'name@example.com' }).click();
        await page.getByRole('textbox', { name: 'name@example.com' }).fill('oksana@zandex.com');
        await page.getByRole('textbox', { name: 'Age' }).click();
        await page.getByRole('textbox', { name: 'Age' }).fill('15');
        await page.getByRole('textbox', { name: 'Salary' }).click();
        await page.getByRole('textbox', { name: 'Salary' }).fill('15');
        await page.getByRole('textbox', { name: 'Department' }).click();
        await page.getByRole('textbox', { name: 'Department' }).fill('15');
        await page.getByRole('button', { name: 'Submit' }).click();
        await expect(page.locator('table tbody tr')).toHaveCount(4);
        const newRow = page.locator('table tbody tr').nth(3); 
        await expect(newRow.locator('td').nth(0)).toHaveText('oksana');
        await expect(newRow.locator('td').nth(1)).toHaveText('chuf');
        await expect(newRow.locator('td').nth(2)).toHaveText('15');
        await expect(newRow.locator('td').nth(3)).toHaveText('oksana@zandex.com');
        await expect(newRow.locator('td').nth(4)).toHaveText('15');
        await expect(newRow.locator('td').nth(5)).toHaveText('15');
        await page.locator('#edit-record-4 > svg > path').click();
        await page.getByRole('textbox', { name: 'Last Name' }).dblclick();
        await page.getByRole('textbox', { name: 'Last Name' }).press('ArrowRight');
        await page.getByRole('textbox', { name: 'Last Name' }).fill('chuff');
        await page.getByRole('button', { name: 'Submit' }).click();
        await expect(newRow.locator('td').nth(1)).toHaveText('chuff');
        await page.locator('#delete-record-4 > svg > path').click();
        await expect(page.locator('table tbody tr')).toHaveCount(3);
      });

      test.skip('Test Buttons', async ({ page }) => {
        await page.getByRole('link', { name: 'Buttons' }).click();
        const doubleButton = page.getByRole('button', { name: 'Double Click Me' });
        const rightButton = page.getByRole('button', { name: 'Right Click Me' });
        const clickButton = page.getByRole('button', { name: 'Click Me', exact: true });
        await doubleButton.dblclick();
        await rightButton.click({ button: 'right' });
        await clickButton.click();
        await expect(page.getByText('You have done a double click')).toBeVisible();
        await expect(page.getByText('You have done a right click')).toBeVisible();
        await expect(page.getByText('You have done a dynamic click')).toBeVisible();
        await expect(doubleButton).toBeVisible();           // button is visible
        await expect(doubleButton).toBeEnabled();           // button is clickable
        await expect(doubleButton).not.toBeDisabled();          // button is disabled
        await expect(doubleButton).toHaveText('Double Click Me');    // button has exact text
        await expect(doubleButton).toContainText('Double Click Me');    // button contains text
        await expect(rightButton).toHaveClass('btn btn-primary');   // button has a class
        await expect(rightButton).not.toBeFocused();    
      });

      test.skip('Test Link Home', async ({ page }) => {
        // await page.pause();

        await page.getByRole('link', { name: 'Links', exact: true }).click();
        await expect(page).toHaveURL('https://demoqa.com/links');
        
        const home = page.getByRole('link', { name: 'Home', exact: true }).first();
        await expect(home).toBeVisible();                     // link is visible
        await expect(home).toBeEnabled();                     // link is enabled
        await expect(home).toHaveText('Home');                // exact text match
        await expect(home).toContainText('Hom');              // partial text match
        await expect(home).toHaveAttribute('href', 'https://demoqa.com');  // exact href match

        const [newPage] = await Promise.all([
          page.context().waitForEvent('page'),    // wait for new tab to open
          home.click()                            // trigger the click
        ]);

        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL('https://demoqa.com/');
        await newPage.close();


        const dynamicLink = page.locator('a[href="https://demoqa.com"]').nth(1);
        await dynamicLink.click();
        await expect(dynamicLink).toBeVisible();                     // link is visible
        await expect(dynamicLink).toBeEnabled();                     // link is enabled
        await expect(dynamicLink).toHaveText('Home');                // exact text match
        await expect(dynamicLink).toContainText('Hom');              // partial text match
        await expect(dynamicLink).toHaveAttribute('href', 'https://demoqa.com');  // exact href match

        const [homePage] = await Promise.all([
          page.context().waitForEvent('page'),    // wait for new tab to open
          dynamicLink.click()                            // trigger the click
        ]);

        await homePage.waitForLoadState();
        await expect(homePage).toHaveURL('https://demoqa.com/');
        await homePage.close();
                 
      });

      test.skip('Test status links', async ({ page }) => {
        await page.goto('https://demoqa.com/links');

        await page.pause();

        const statusLinks = [
          { name: 'Created',       status: 201, statusText: 'Created' },
          { name: 'No Content',    status: 204, statusText: 'No Content' },
          { name: 'Moved',         status: 301, statusText: 'Moved Permanently' },
          { name: 'Bad Request',   status: 400, statusText: 'Bad Request' },
          { name: 'Unauthorized',  status: 401, statusText: 'Unauthorized' },
          { name: 'Forbidden',     status: 403, statusText: 'Forbidden' },
          { name: 'Not Found',     status: 404, statusText: 'Not Found' },
        ];

        for (const { name, status, statusText } of statusLinks) {
          const link = page.getByRole('link', { name: name });

          const [response] = await Promise.all([
            page.waitForResponse(resp => resp.url().includes('demoqa.com')),
            link.click()
          ]);

          console.log(`${name}: ${response.status()} ${response.statusText()}`);

          expect(response.status()).toBe(status);
          expect(response.statusText()).toBe(statusText);
        }
      });

    test.skip('check single broken link', async ({ page }) => {
      await page.goto('https://demoqa.com/broken');

      // get the href and send a direct request
      const brokenLink = page.getByRole('link', { name: 'Click Here for Broken Link' });
      const href = await brokenLink.getAttribute('href');

      const response = await page.request.get(href);

      console.log(response.status());         // 500
      expect(response.status()).toBe(500);    // assert broken
      expect(response.ok()).toBeFalsy();     // ok() is false for non 2xx

      // --- normal link ---
      const normalLink = page.getByRole('link', { name: 'Click Here for Valid Link' });
      const linkHref = await normalLink.getAttribute('href');
      const linkResponse = await page.request.get(linkHref);

      expect(linkResponse.status()).toBe(200);
      expect(linkResponse.ok()).toBeTruthy();
    });

    test.skip('check images', async ({ page }) => {
      await page.goto('https://demoqa.com/broken');
      await page.pause();

      const validImage = page.locator('img').nth(1);    // first image is valid
      const validImageSrc = await validImage.getAttribute('src');
      const validImageResponse = await page.request.get(validImageSrc);

      expect(validImageResponse.status()).toBe(200);
      expect(validImageResponse.ok()).toBeTruthy(); 

      const brokenImage = page.locator('img').nth(2);    // second image is broken
      // const imageSrc = await brokenImage.getAttribute('src');
      // const imageResponse = await page.request.get(imageSrc);

      // await expect(imageResponse.status()).toBe(500);
      // expect(imageResponse.ok()).toBeFalsy();

      const brokenWidth = await brokenImage.evaluate(img => img.naturalWidth);
      console.log('Broken image naturalWidth:', brokenWidth);
      expect(brokenWidth).toBe(0);
    });

    test.skip('check download', async ({ page }) => {
      await page.goto('https://demoqa.com/upload-download');
      await page.pause();

      // ✅ CORRECT — both start at the same time
      const [download] = await Promise.all([
        page.waitForEvent('download'),       // 1. start listening first
        page.getByRole('button', { name: 'Download' }).click()                       // 2. trigger the event
      ]);

      const fileName = download.suggestedFilename();
      const savePath = path.join('./downloads', fileName);
      await download.saveAs(savePath);

      console.log('Downloaded file:', fileName);
      expect(fileName).toContain('sampleFile');
      expect(fs.existsSync(savePath)).toBeTruthy();    // file exists on disk

      // --- UPLOAD ---
      const uploadInput = page.locator('#uploadFile');

      // upload the file we just downloaded
      await uploadInput.setInputFiles(savePath);

      // assert file name shown on page
      await expect(page.locator('#uploadedFilePath')).toContainText(fileName);

      // interact with the file input (choose file) — use the file we downloaded
      const fileInput = page.locator('#uploadFile');
      await expect(fileInput).toBeVisible();
      await expect(fileInput).toBeEnabled();
      // upload the same file we downloaded earlier
      await fileInput.setInputFiles(savePath);
    });

    test('dynamic properties', async ({ page }) => {
      await page.goto('https://demoqa.com/dynamic-properties');

      // --- 1. button enables after 5 seconds ---
      const enableBtn = page.locator('#enableAfter');

      // assert disabled at start
      await expect(enableBtn).toBeDisabled();

      // wait until enabled (default timeout should cover 5s)
      await expect(enableBtn).toBeEnabled({ timeout: 8000 });

      await page.goto('https://demoqa.com/dynamic-properties');

      // --- 2. color changes after 5 seconds ---
      const colorBtn = page.locator('#colorChange');

      // assert no red class at start
      await expect(colorBtn).not.toHaveClass(/text-danger/);

      // wait for color class to appear
      await expect(colorBtn).toHaveClass(/text-danger/, { timeout: 8000 });


      await page.goto('https://demoqa.com/dynamic-properties');
      // --- 3. button visible after 5 seconds ---
      const visibleBtn = page.locator('#visibleAfter');

      // assert not visible at start
      await expect(visibleBtn).not.toBeVisible();

      // wait until visible
      await expect(visibleBtn).toBeVisible({ timeout: 8000 });

      // --- random id --- locate by text, ignore the id
      const randomIdText = page.getByText('This text has random Id');
      await expect(randomIdText).toBeVisible();

      // verify it actually HAS an id (even though we don't know the value)
      const id = await randomIdText.getAttribute('id');
      console.log('Random id:', id);          // e.g. 'a1b2c3d4'
      expect(id).not.toBeNull();             // ✅ id exists
      expect(id).not.toBe('');              // ✅ id is not empty
      expect(id?.length).toBeGreaterThan(0); // ✅ id has some value
    });
});