import {test,expect} from '@playwright/test'

test.describe('Login Functionality',()=>{

test.beforeEach('Go to login page',async ({page})=>{
    // navigating to the home page before each test
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    await expect(page).toHaveTitle('CURA Healthcare Service');
    const headerText = await page.locator('.text-vertical-center h1').textContent();
    expect(headerText).toContain('CURA Healthcare Service');

    });
    
test('login with valid credentials', async ({page})=>{

  // validating the login functionality with valid credentials
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await page.getByLabel('Username').fill('John Doe');
    await page.getByLabel('Password').fill('ThisIsNotAPassword');
    await page.getByRole('button', { name: 'Login' }).click();

  // asserting the text on the appointment page after successful login
    await expect(page.locator("h2")).toContainText('Make Appointment'); 
    
    });

test('login with invalid credentials', async ({page})=>{

    // validating the login functionality with invalid credentials
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await page.getByLabel('Username').fill('ffwsf');
    await page.getByLabel('Password').fill('fe');
    await page.getByRole('button', { name: 'Login' }).click();

    // asserting the error message for invalid login
    await expect(page.locator('.text-danger')).toContainText('Login failed! Please ensure the username and password are valid.');
    });

});


