// spec: test-plans/automation-practice-form.plan.md
// Chapter 1: Happy Path and Basic Form Submission

import { test, expect } from '@playwright/test';

test.describe('Form Tests basic', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
  });

  test('Submit valid form with all required fields filled', async ({ page }) => {
    // Navigate to the automation practice form page
    await page.goto('https://demoqa.com/automation-practice-form');
    
    // Verify form page loads with the correct title
    const heading = await page.getByRole('heading', { name: 'Student Registration Form' });
    await expect(heading).toBeVisible();

    // Enter first name 'John'
    await page.locator('#firstName').fill('John');
    await expect(page.locator('#firstName')).toHaveValue('John');

    // Enter last name 'Doe'
    await page.locator('#lastName').fill('Doe');
    await expect(page.locator('#lastName')).toHaveValue('Doe');

    // Enter email 'john.doe@example.com'
    await page.locator('#userEmail').fill('john.doe@example.com');
    await expect(page.locator('#userEmail')).toHaveValue('john.doe@example.com');

    // Select 'Male' gender radio button
    await page.locator('#gender-radio-1').click();
    await expect(page.locator('#gender-radio-1')).toBeChecked();

    // Enter mobile number '9876543210'
    await page.locator('input[placeholder="Mobile Number"]').fill('9876543210');
    await expect(page.locator('input[placeholder="Mobile Number"]')).toHaveValue('9876543210');

    // Click on Date of Birth field and select date (15 Jan 1990)
    await page.locator('#dateOfBirthInput').click();
    
    // Select January from the month dropdown
    await page.locator('select.react-datepicker__month-select').selectOption(['0']);
    
    // Select 1990 from the year dropdown
    await page.locator('select.react-datepicker__year-select').selectOption(['1990']);
    
    // Select day 15 from the date picker calendar
    await page.locator('//div[contains(@class, \'react-datepicker__day\') and text()=\'15\']').click();
    
    // Verify date of birth is set
    await expect(page.locator('#dateOfBirthInput')).toHaveValue('15 Jan 1990');

    // Click on Subjects field and select 'Maths'
    await page.locator('#subjectsInput').click();
    await page.locator('#subjectsInput').pressSequentially('Maths');
    await page.locator('//div[contains(@class, \'option\') and text()=\'Maths\']').click();
    
    // Verify Maths is added to Subjects field
    const subjectsValue = page.locator('.subjects-auto-complete__multi-value__label');
    await expect(subjectsValue.filter({ hasText: 'Maths' })).toBeVisible();
 

    // Check the 'Sports' checkbox under Hobbies
    await page.locator('#hobbies-checkbox-1').click();
    await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();

    // Enter current address
    await page.locator('#currentAddress').fill('Flat 123, Main Street, London');
    await expect(page.locator('#currentAddress')).toHaveValue('Flat 123, Main Street, London');

    // Select 'NCR' from the State dropdown
    await page.locator('#state').click();
    await page.locator('#state').pressSequentially('NCR');  
    await page.locator('//div[contains(@class, \'option\') and text()=\'NCR\']').click();
    
    // Verify State is selected
    const stateValue = await page.locator('#state .css-single-value, #state [class$="singleValue"]').textContent();
    expect(stateValue).toContain('NCR');

    // Select 'Delhi' from the City dropdown
    await page.locator('#city').click();
    await page.locator('#city').pressSequentially('Delhi');
    await page.locator('//div[contains(@class, \'option\') and text()=\'Delhi\']').click();
    
    // Verify City is selected
    const cityValue = await page.locator('#city .css-single-value, #city [class$="singleValue"]').textContent();
    expect(cityValue).toContain('Delhi');

    // Click the Submit button
    await page.locator('#submit').click();
    
    // Verify form is submitted successfully - look for success message
    await expect(page.locator('//div[contains(@class, \'modal-body\')]')).toBeVisible();
    const successText = await page.locator('body').textContent();
    expect(successText).toContain('Thanks for submitting the form');
  });

  test('Submit form with multiple hobbies selected', async ({ page }) => {
    // Navigate to the form page
    await page.goto('https://demoqa.com/automation-practice-form');
    
    // Verify form loads
    const heading = await page.getByRole('heading', { name: 'Student Registration Form' });
    await expect(heading).toBeVisible();

    // Fill first name 'Alice'
    await page.locator('#firstName').fill('Alice');
    await expect(page.locator('#firstName')).toHaveValue('Alice');

    // Fill last name 'Smith'
    await page.locator('#lastName').fill('Smith');
    await expect(page.locator('#lastName')).toHaveValue('Smith');

    // Fill email 'alice@example.com'
    await page.locator('#userEmail').fill('alice@example.com');
    await expect(page.locator('#userEmail')).toHaveValue('alice@example.com');

    // Select 'Female' gender
    await page.locator('#gender-radio-2').click();
    await expect(page.locator('#gender-radio-2')).toBeChecked();

    // Enter mobile number '9123456789'
    await page.locator('input[placeholder="Mobile Number"]').fill('9123456789');
    await expect(page.locator('input[placeholder="Mobile Number"]')).toHaveValue('9123456789');

    // Set Date of Birth to 20 Mar 1995
    await page.locator('#dateOfBirthInput').click();
    
    // Select March from the month dropdown
    await page.locator('select.react-datepicker__month-select').selectOption(['2']);
    
    // Select 1995 from the year dropdown
    await page.locator('select.react-datepicker__year-select').selectOption(['1995']);
    
    // Select day 20 from the date picker calendar
    await page.locator('//div[contains(@class, \'react-datepicker__day\') and text()=\'20\']').click();
    
    // Verify date is set
    await expect(page.locator('#dateOfBirthInput')).toHaveValue('20 Mar 1995');

    // Select multiple subjects: 'Physics' and 'English'
    await page.locator('#subjectsInput').click();
    await page.locator('#subjectsInput').pressSequentially('Physics');
    await page.locator('//div[contains(@class, \'option\') and text()=\'Physics\']').click();
    
    // Add second subject
    await page.locator('#subjectsInput').click();
    await page.locator('#subjectsInput').pressSequentially('English');
    await page.locator('//div[contains(@class, \'option\') and text()=\'English\']').click();
    
    // Verify both subjects are selected
    const subjectsValue = await page.locator('.subjects-auto-complete__multi-value__label').allTextContents();
    expect(subjectsValue).toContain('Physics');
    expect(subjectsValue).toContain('English');

    // Check all three hobbies: 'Sports', 'Reading', and 'Music'
    await page.locator('#hobbies-checkbox-1').click(); // Sports
    await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();
    
    await page.locator('#hobbies-checkbox-2').click(); // Reading
    await expect(page.locator('#hobbies-checkbox-2')).toBeChecked();
    
    await page.locator('#hobbies-checkbox-3').click(); // Music
    await expect(page.locator('#hobbies-checkbox-3')).toBeChecked();

    // Fill remaining required fields
    await page.locator('#currentAddress').fill('123 Queen Street, New York');
    await expect(page.locator('#currentAddress')).toHaveValue('123 Queen Street, New York');

    // Select State
    await page.locator('#state').click();
    await page.locator('#state').pressSequentially('Haryana');
    await page.locator('//div[contains(@class, \'option\') and text()=\'Haryana\']').click();

    // Select City
    await page.locator('#city').click();
    await page.locator('#city').pressSequentially('Panipat');
    await page.locator('//div[contains(@class, \'option\') and text()=\'Panipat\']').click();

    // Submit the form
    await page.locator('#submit').click();
    
    // Verify form is submitted successfully
    await expect(page.locator('//div[contains(@class, \'modal-body\')]')).toBeVisible();
    const successText = await page.locator('body').textContent();
    expect(successText).toContain('Thanks for submitting the form');
  });
});
