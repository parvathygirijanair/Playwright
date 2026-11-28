
const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
test('DemoQA Form Submission Using Faker', async ({ page }) => {
    // 1. Generate random test data
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email();
    const mobile = faker.string.numeric(10);
    const dob = faker.date.birthdate({min: 18,max: 30,mode: 'age'});
    // 2. Display generated data in console
    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    console.log('Email:', email);
    console.log('Mobile:', mobile);
    console.log('Date of Birth:', dob.toDateString());
    // 3. Navigate to DemoQA form
    await page.goto('https://demoqa.com/automation-practice-form');
    // 4. Enter personal details
    await page.locator('#firstName').fill(firstName);
    await page.locator('#lastName').fill(lastName);
    await page.locator('#userEmail').fill(email);
    await page.locator('#userNumber').fill(mobile);
    // 5. Select Gender
    await page.locator('label[for="gender-radio-1"]').click();
    // 6. Select Date of Birth
    const month = dob.getMonth();
    const year = dob.getFullYear();
    const day = dob.getDate();

    await page.locator('#dateOfBirthInput').click();

    await page.locator('.react-datepicker__year-select')
        .selectOption(String(year));

    await page.locator('.react-datepicker__month-select')
        .selectOption(String(month));
    await page.locator(
        `.react-datepicker__day--0${day.toString().padStart(2, '0')}:not(.react-datepicker__day--outside-month)`).click();

    // 7. Enter Subject
    await page.locator('#subjectsInput').fill('Maths');
    await page.locator('.subjects-auto-complete__option').filter({ hasText: 'Maths' }).click();

    // 8. Select Hobbies
    await page.locator('label[for="hobbies-checkbox-1"]').click();
    await page.locator('label[for="hobbies-checkbox-2"]').click();

    // 9. Enter current address
    await page.locator('#currentAddress').fill(faker.location.streetAddress());

    // 10. Select State
    await page.locator('#state').click();
    await page.locator('#react-select-3-input').fill('NCR');
    await page.keyboard.press('Enter');

    // 11. Select City
    await page.locator('#city').click();
    await page.locator('#react-select-4-input').fill('Delhi');
    await page.keyboard.press('Enter');
    // 12. Submit form
    await page.locator('#submit').click();
    // 13. Verify successful submission
    await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');

});
