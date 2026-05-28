import { test, expect } from '@playwright/test';

test.describe('Make Appointment Functionality', () => {

test.beforeEach('Go to login page',async ({page})=>{
    // navigating to the home page before each test
    await page.goto('https://katalon-demo-cura.herokuapp.com/');

   // validating the login functionality with valid credentials
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await page.getByLabel('Username').fill('John Doe');
    await page.getByLabel('Password').fill('ThisIsNotAPassword');
    await page.getByRole('button', { name: 'Login' }).click();
});

test('Make Appointment', async ({ page }) => {
  await page.getByLabel('Facility').selectOption('Seoul CURA Healthcare Center');
  await page.getByRole('heading', { name: 'Make Appointment' }).click();
  await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
  await page.getByRole('radio', { name: 'Medicaid' }).check();
  await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
  await page.getByRole('cell', { name: '13' }).click();
  await page.getByRole('textbox', { name: 'Comment' }).click();
  await page.getByRole('textbox', { name: 'Comment' }).fill('Test multiline');
  await page.getByRole('button', { name: 'Book Appointment' }).click();
  await expect(page.locator('h2')).toContainText('Appointment Confirmation');
  await expect(page.getByText('Please be informed that your')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Go to Homepage' })).toBeVisible();
});

});

