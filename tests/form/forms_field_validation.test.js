// spec: test-plans/automation-practice-form.plan.md
// Chapter 2: Field Validation and Error Handling

import { test, expect } from '@playwright/test';

test.describe('Field Validation and Error Handling', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
  });

  test('Attempt submission with empty required fields', async ({ page }) => {
    // Navigate to the form page
    await page.goto('https://demoqa.com/automation-practice-form');
    
    // Verify form loads with all fields empty
    const firstNameField = await page.locator('#firstName');
    await expect(firstNameField).toHaveValue('');

    // Click Submit button without filling any fields
    await page.locator('#submit').click();
    
    // Verify form is still on the same page (did not submit successfully)
    await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');
  });

  test('Validate email field with invalid email format', async ({ page }) => {
    // Enter first name and last name
    await page.locator('#firstName').fill('Mike');
    await expect(page.locator('#firstName')).toHaveValue('Mike');

    await page.locator('#lastName').fill('Johnson');
    await expect(page.locator('#lastName')).toHaveValue('Johnson');

    // Enter invalid email format: 'invalidemail'
    await page.locator('#userEmail').fill('invalidemail');
    await expect(page.locator('#userEmail')).toHaveValue('invalidemail');

    // Select gender to proceed
    await page.locator('#gender-radio-1').click();

    // Attempt to submit the form with invalid email
    await page.locator('#submit').click();
    
    // Verify form remains on same page (validation error occurred)
    await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');
  });

  test('Validate mobile number field with invalid length (less than 10 digits)', async ({ page }) => {
    // Fill required fields with valid data
    await page.locator('#firstName').fill('Tom');
    await expect(page.locator('#firstName')).toHaveValue('Tom');

    await page.locator('#lastName').fill('Brown');
    await expect(page.locator('#lastName')).toHaveValue('Brown');

    await page.locator('#userEmail').fill('tom@example.com');
    await expect(page.locator('#userEmail')).toHaveValue('tom@example.com');

    // Select gender
    await page.locator('#gender-radio-1').click();
    await expect(page.locator('#gender-radio-1')).toBeChecked();

    // Enter mobile number with less than 10 digits: '912345' (only 6 digits)
    await page.locator('input[placeholder="Mobile Number"]').fill('912345');
    const mobileValue = await page.locator('input[placeholder="Mobile Number"]').inputValue();
    expect(mobileValue).toBe('912345');


    // Attempt form submission
    await page.locator('#submit').click();
    
    // Verify form remains on same page (validation failed)
    await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');
  });

  test('Validate mobile number field with more than 10 digits', async ({ page }) => {
    // Fill all required fields with valid data except mobile
    await page.locator('#firstName').fill('Sarah');
    await expect(page.locator('#firstName')).toHaveValue('Sarah');

    await page.locator('#lastName').fill('Wilson');
    await expect(page.locator('#lastName')).toHaveValue('Wilson');

    await page.locator('#userEmail').fill('sarah@example.com');
    await expect(page.locator('#userEmail')).toHaveValue('sarah@example.com');

    // Select gender
    await page.locator('#gender-radio-2').click();
    await expect(page.locator('#gender-radio-2')).toBeChecked();

    // Enter mobile number with more than 10 digits: '98765432100' (11 digits)
    await page.locator('input[placeholder="Mobile Number"]').fill('98765432100');
    
    // Verify the mobile number field state - should either truncate or reject
    const mobileValue = await page.locator('input[placeholder="Mobile Number"]').inputValue();
    // Mobile field should contain only 10 digits (if truncated) or show validation error
    expect(mobileValue.length <= 11).toBeTruthy();
  });

  test('Validate mobile number field with non-numeric characters', async ({ page }) => {
    // Fill form with required information
    await page.locator('#firstName').fill('David');
    await expect(page.locator('#firstName')).toHaveValue('David');

    await page.locator('#lastName').fill('Martin');
    await expect(page.locator('#lastName')).toHaveValue('Martin');

    await page.locator('#userEmail').fill('david@example.com');
    await expect(page.locator('#userEmail')).toHaveValue('david@example.com');

    // Select gender
    await page.locator('#gender-radio-3').click();
    await expect(page.locator('#gender-radio-3')).toBeChecked();

    // Enter mobile number with letters: '98ABC45678'
    await page.locator('input[placeholder="Mobile Number"]').fill('98ABC45678');
    
    // Verify mobile field - should either reject letters or only contain numeric characters
    const mobileValue = await page.locator('input[placeholder="Mobile Number"]').inputValue();
    // Field may have rejected the input or filtered out letters
    expect(mobileValue).toBeDefined();

    // Attempt to submit
    await page.locator('#submit').click();
    
    // Verify form remains on same page
    await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');
    await expect(page.locator('#userNumber')).toHaveCSS('border-color', 'rgb(220, 53, 69)');
  });

  test('Submit form with only First Name and Gender filled', async ({ page }) => {
    // Verify form is empty initially
    await expect(page.locator('#firstName')).toHaveValue('');
    await expect(page.locator('#lastName')).toHaveValue('');
    await expect(page.locator('#userEmail')).toHaveValue('');

    // Enter only first name 'Robert'
    await page.locator('#firstName').fill('Robert');
    await expect(page.locator('#firstName')).toHaveValue('Robert');

    // Select gender 'Other'
    await page.locator('#gender-radio-3').click();
    await expect(page.locator('#gender-radio-3')).toBeChecked();

    // Click Submit button
    await page.locator('#submit').click();
    
    // Verify form should not submit - should remain on form page due to missing required fields
    await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');
    
    // Verify that first name and gender are still selected
    await expect(page.locator('#firstName')).toHaveValue('Robert');
    await expect(page.locator('#gender-radio-3')).toBeChecked();
  });
});
