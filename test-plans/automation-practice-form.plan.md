# Automation Practice Form Test Plan

## Application Overview

This test plan covers comprehensive testing of the DemoQA Automation Practice Form (Student Registration Form). The form includes personal information fields, contact details, gender selection, date of birth, academic subjects, hobbies, file upload, address information, and state/city selection. The tests cover happy path scenarios, edge cases, validation, error handling, and field interactions.

## Test Scenarios

### 1. Happy Path and Basic Form Submission

**Seed:** `tests/seed.spec.ts`

#### 1.1. Submit valid form with all required fields filled

**File:** `tests/forms/happy-path.spec.ts`

**Steps:**
  1. Navigate to the automation practice form page
    - expect: Form page should load successfully with title 'Student Registration Form'
  2. Enter first name 'John'
    - expect: First name field should display 'John'
  3. Enter last name 'Doe'
    - expect: Last name field should display 'Doe'
  4. Enter email 'john.doe@example.com'
    - expect: Email field should display 'john.doe@example.com'
  5. Select 'Male' gender radio button
    - expect: Male radio button should be selected
  6. Enter mobile number '9876543210'
    - expect: Mobile number field should display '9876543210'
  7. Click on Date of Birth field and select a date (e.g., 15 Jan 1990)
    - expect: Date of Birth field should display the selected date
  8. Click on Subjects field and select 'Maths'
    - expect: 'Maths' should be added to the Subjects field
  9. Check the 'Sports' checkbox under Hobbies
    - expect: Sports checkbox should be checked
  10. Upload a valid image file using the Choose File button
    - expect: File should be selected and displayed in the Picture field
  11. Enter current address 'Flat 123, Main Street, London'
    - expect: Current Address field should display the entered address
  12. Select 'NCR' from the State dropdown
    - expect: State dropdown should display 'NCR' as selected
  13. Select 'Delhi' from the City dropdown
    - expect: City dropdown should display 'Delhi' as selected
  14. Click the Submit button
    - expect: Form should be submitted successfully and a success message should appear

#### 1.2. Submit form with multiple hobbies selected

**File:** `tests/forms/happy-path.spec.ts`

**Steps:**
  1. Fill form with required information: First name 'Alice', Last name 'Smith', Email 'alice@example.com'
    - expect: All required text fields should be populated
  2. Select 'Female' gender
    - expect: Female radio button should be selected
  3. Enter mobile number '9123456789'
    - expect: Mobile number field should show '9123456789'
  4. Set Date of Birth to 20 Mar 1995
    - expect: Date of Birth field should display the selected date
  5. Select multiple subjects: 'Physics' and 'English'
    - expect: Both 'Physics' and 'English' should be added to Subjects field
  6. Check all three hobbies: 'Sports', 'Reading', and 'Music'
    - expect: All three hobby checkboxes should be checked
  7. Upload a valid file and fill remaining fields
    - expect: File should be successfully selected
  8. Complete form and submit
    - expect: Form should submit successfully with all selections preserved

### 2. Field Validation and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 2.1. Attempt submission with empty required fields

**File:** `tests/forms/validation.spec.ts`

**Steps:**
  1. Navigate to the form page
    - expect: Form should load with all fields empty
  2. Click Submit button without filling any fields
    - expect: Form should not submit, or validation error should appear for required fields

#### 2.2. Validate email field with invalid email format

**File:** `tests/forms/validation.spec.ts`

**Steps:**
  1. Enter first name and last name
    - expect: Text fields should accept input
  2. Enter invalid email format: 'invalidemail'
    - expect: Email field should accept the input or show validation error
  3. Attempt to submit the form
    - expect: Form should either reject invalid email or accept it based on validation rules

#### 2.3. Validate mobile number field with invalid length

**File:** `tests/forms/validation.spec.ts`

**Steps:**
  1. Fill required fields with valid data
    - expect: Text fields should accept input
  2. Enter mobile number with less than 10 digits: '912345'
    - expect: Mobile field should either reject or show validation message
  3. Attempt form submission
    - expect: Form should validate mobile number length before submission

#### 2.4. Validate mobile number field with more than 10 digits

**File:** `tests/forms/validation.spec.ts`

**Steps:**
  1. Fill all required fields with valid data except mobile
    - expect: Fields should accept valid input
  2. Enter mobile number with more than 10 digits: '98765432100'
    - expect: Mobile field should either truncate to 10 digits or reject the input
  3. Verify the mobile number field state
    - expect: Mobile field should contain only 10 digits or show validation error

#### 2.5. Validate mobile number field with non-numeric characters

**File:** `tests/forms/validation.spec.ts`

**Steps:**
  1. Fill form with required information
    - expect: Required fields should be populated
  2. Enter mobile number with letters: '98ABC45678'
    - expect: Mobile field should reject letters or accept only numeric input

#### 2.6. Submit form with only First Name and Gender filled

**File:** `tests/forms/validation.spec.ts`

**Steps:**
  1. Navigate to form page
    - expect: Form should be empty
  2. Enter only first name 'Robert'
    - expect: First name field should display 'Robert'
  3. Select gender 'Other'
    - expect: Other radio button should be selected
  4. Click Submit button
    - expect: Form should not submit or show validation errors for missing required fields

### 3. Date Picker and State/City Selection

**Seed:** `tests/seed.spec.ts`

#### 3.1. Select date of birth from date picker

**File:** `tests/forms/date-state-city.spec.ts`

**Steps:**
  1. Navigate to the form page
    - expect: Form should load successfully
  2. Click on Date of Birth field
    - expect: Date picker calendar should appear
  3. Navigate to year 1995 and select 25 December
    - expect: Date of Birth field should display '25 Dec 1995'
  4. Fill remaining required fields and submit
    - expect: Form should submit with the selected date

#### 3.2. Select state and verify dependent city dropdown

**File:** `tests/forms/date-state-city.spec.ts`

**Steps:**
  1. Fill all required form fields
    - expect: Form fields should be populated
  2. Click on State dropdown and select 'Haryana'
    - expect: State dropdown should display 'Haryana' as selected
  3. Click on City dropdown
    - expect: City dropdown should display only cities in Haryana state
  4. Select a city from Haryana (e.g., 'Panipat')
    - expect: City should be successfully selected
  5. Submit the form
    - expect: Form should submit with selected state and city

#### 3.3. Change state and verify city dropdown resets

**File:** `tests/forms/date-state-city.spec.ts`

**Steps:**
  1. Fill form fields and select State 'NCR'
    - expect: NCR state should be selected
  2. Select City 'Delhi'
    - expect: Delhi should be selected from NCR cities
  3. Change State to 'Rajasthan'
    - expect: City dropdown should reset or update to show Rajasthan cities
  4. Click on City dropdown
    - expect: Only Rajasthan cities should be available in the dropdown

#### 3.4. Verify all states are available in state dropdown

**File:** `tests/forms/date-state-city.spec.ts`

**Steps:**
  1. Click on State dropdown to open it
    - expect: State dropdown should display all available states
  2. Verify states include: NCR, Haryana, Rajasthan, and other states
    - expect: All expected states should be listed in the dropdown

### 4. Subjects and File Upload

**Seed:** `tests/seed.spec.ts`

#### 4.1. Select single subject from subjects dropdown

**File:** `tests/forms/subjects-upload.spec.ts`

**Steps:**
  1. Navigate to form page
    - expect: Form should load
  2. Click on Subjects field
    - expect: Subjects dropdown/combobox should open showing available subjects
  3. Type 'Math' or select 'Maths' from the list
    - expect: 'Maths' should be added to the Subjects field
  4. Fill other required fields and submit form
    - expect: Form should submit with Maths selected

#### 4.2. Select multiple subjects and verify all are displayed

**File:** `tests/forms/subjects-upload.spec.ts`

**Steps:**
  1. Fill required name and contact information
    - expect: Required fields should have data
  2. Click on Subjects field and select 'English'
    - expect: 'English' should appear in Subjects field
  3. Click on Subjects field again and select 'Science'
    - expect: Both 'English' and 'Science' should be displayed
  4. Click on Subjects field again and select 'History'
    - expect: 'English', 'Science', and 'History' should all be visible

#### 4.3. Upload valid image file

**File:** `tests/forms/subjects-upload.spec.ts`

**Steps:**
  1. Fill required form fields with valid data
    - expect: All required fields should be populated
  2. Click on 'Choose File' button in Picture section
    - expect: File picker dialog should open
  3. Select a valid image file (JPG, PNG, etc.)
    - expect: File should be selected and file name should be displayed
  4. Submit the form
    - expect: Form should submit successfully with the uploaded file

#### 4.4. Attempt to upload file and cancel operation

**File:** `tests/forms/subjects-upload.spec.ts`

**Steps:**
  1. Fill form with required information
    - expect: Form fields should be populated
  2. Click on 'Choose File' button
    - expect: File picker dialog should appear
  3. Cancel the file picker dialog without selecting a file
    - expect: File picker should close without selecting any file
  4. Verify Picture field remains empty or unchanged
    - expect: Picture field should remain empty

### 5. Edge Cases and Field-Specific Tests

**Seed:** `tests/seed.spec.ts`

#### 5.1. Submit form with special characters in name fields

**File:** `tests/forms/edge-cases.spec.ts`

**Steps:**
  1. Enter first name with special characters: 'John-Paul'
    - expect: First name field should accept hyphenated name
  2. Enter last name with special characters: "O'Brien"
    - expect: Last name field should accept names with apostrophes
  3. Fill all other required fields with valid data
    - expect: All fields should accept the input
  4. Submit the form
    - expect: Form should submit successfully with special characters in names

#### 5.2. Submit form with long address text

**File:** `tests/forms/edge-cases.spec.ts`

**Steps:**
  1. Fill required form fields
    - expect: Fields should be populated
  2. Enter a very long address (250+ characters): 'Flat 123, Building A, XYZ Residential Complex, Main Street, Near City Center, London, United Kingdom, Postal Code: SW1A1AA'
    - expect: Address field should accept long text or show length limit
  3. Submit the form
    - expect: Form should either submit with full address or truncate according to field limits

#### 5.3. Verify radio button groups are mutually exclusive

**File:** `tests/forms/edge-cases.spec.ts`

**Steps:**
  1. Fill required fields
    - expect: Form should have valid data
  2. Select 'Male' gender radio button
    - expect: Male radio button should be selected
  3. Select 'Female' gender radio button
    - expect: Female should be selected and Male should be deselected
  4. Select 'Other' gender radio button
    - expect: Other should be selected and previous selection should be deselected

#### 5.4. Uncheck previously selected hobbies

**File:** `tests/forms/edge-cases.spec.ts`

**Steps:**
  1. Fill required form fields
    - expect: Form should be ready for hobby selection
  2. Check 'Sports' and 'Music' checkboxes
    - expect: Both checkboxes should be checked
  3. Uncheck 'Sports' checkbox
    - expect: Sports should be unchecked while Music remains checked
  4. Uncheck 'Music' checkbox
    - expect: Music should be unchecked, leaving no hobbies selected

#### 5.5. Submit form without selecting any hobby

**File:** `tests/forms/edge-cases.spec.ts`

**Steps:**
  1. Fill all required fields except hobbies
    - expect: Required fields should be populated
  2. Leave all hobby checkboxes unchecked
    - expect: All hobbies should remain unchecked
  3. Submit the form
    - expect: Form should submit successfully without hobbies selection

#### 5.6. Submit form without uploading a file

**File:** `tests/forms/edge-cases.spec.ts`

**Steps:**
  1. Fill all required form fields
    - expect: Required fields should have valid data
  2. Skip the file upload (Picture field)
    - expect: Picture field should remain empty
  3. Submit the form
    - expect: Form should submit successfully without a file, or show validation error if file is required

### 6. Form Reset and Navigation

**Seed:** `tests/seed.spec.ts`

#### 6.1. Verify form clears after successful submission

**File:** `tests/forms/reset-navigation.spec.ts`

**Steps:**
  1. Fill and submit the form with valid data
    - expect: Form should submit successfully
  2. Observe form state after submission
    - expect: Form should either display success message or clear all fields

#### 6.2. Navigate back to form and verify it resets

**File:** `tests/forms/reset-navigation.spec.ts`

**Steps:**
  1. Fill form with data and submit
    - expect: Form should submit
  2. Navigate back to the form page
    - expect: Form should load fresh without previous data
  3. Verify all fields are empty
    - expect: All form fields should be reset to default state

#### 6.3. Verify data persistence when navigating away and returning without submission

**File:** `tests/forms/reset-navigation.spec.ts`

**Steps:**
  1. Fill some form fields (name, email, gender)
    - expect: Fields should display entered data
  2. Navigate to a different page
    - expect: Navigation should be successful
  3. Navigate back to the form
    - expect: Form data may or may not be retained depending on implementation
