// **Steps:**
//   1. Navigate to the form page
//     - expect: Form should load successfully
//   2. Click on Date of Birth field
//     - expect: Date picker calendar should appear
//   3. Navigate to year 1995 and select 25 December
//     - expect: Date of Birth field should display '25 Dec 1995'
//   4. Fill remaining required fields and submit
//     - expect: Form should submit with the selected date

import { test, expect } from '@playwright/test';

test.describe('Form Test Date Picker', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://demoqa.com/automation-practice-form');
    });

    test('Select date of birth using date picker', async ({page}) => {
        const today = new Date();
        const currentDay = String(today.getDate());
        const currentMonth = String(today.getMonth()); // 0-11 for react-datepicker
        const currentYear = String(today.getFullYear());

        // Click on Date of Birth field to open date picker
        await page.locator('#dateOfBirthInput').click();

        // ── MONTHS ──
        const monthSelect = page.locator('select.react-datepicker__month-select');
        

        // Get all option values
        const monthOptions = await monthSelect.locator('option').allTextContents();

        // Expected 12 months
        const expectedMonths = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
        ];

        expect(monthOptions).toEqual(expectedMonths);
        await monthSelect.selectOption(currentMonth);
        // ── YEARS ──
        const yearSelect = page.locator('select.react-datepicker__year-select');

        // Get all option values
        const yearOptions = await yearSelect.locator('option').allTextContents();

        // Build expected years from 1900 to 2100 dynamically
        const expectedYears = [];
        for (let y = 1900; y <= 2100; y++) {
        expectedYears.push(String(y));
        }

        expect(yearOptions).toEqual(expectedYears);
        await yearSelect.selectOption(currentYear);
        await page.locator(
        `.react-datepicker__day--0${currentDay.padStart(2, '0')}:not(.react-datepicker__day--outside-month)`
        ).click();
        const expectedDate = today.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }); 

        await expect(page.locator('#dateOfBirthInput')).toHaveValue(expectedDate);
    });

});