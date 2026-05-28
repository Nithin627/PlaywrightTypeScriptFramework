import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Launch Url
  await page.goto('https://katalon-demo-cura.herokuapp.com/');

  // Click on Make Appointment link
  await page.getByRole('link', { name: 'Make Appointment' }).click();
  await expect(page.getByText('Please login to make')).toBeVisible();

  // Login with valid credentials
  await page.getByLabel('Username').fill('John Doe');
  await page.getByLabel('Password').fill('ThisIsNotAPassword');
  await page.getByRole('button', { name: 'Login' }).click();

  // Assert if the user is navigated to the Make Appointment page
  await expect(page.locator('h2')).toContainText('Make Appointment');
  
});