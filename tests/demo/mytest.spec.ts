import {test,expect} from '@playwright/test'

test('Should load page with correct title', async ({page})=>{
    /*
    1. Go to the home page
    2. Assert if the title is correct
    3. Assert header text
    */

   await page.goto('https://katalon-demo-cura.herokuapp.com/');
   await expect(page).toHaveTitle('CURA Healthcare Service');
   const headerText = await page.locator('.text-vertical-center h1').textContent();
   await expect(headerText).toBe('CURA Healthcare Service');

});

test.only('Should do something',{tag: '@smoke'}, async ({page}, testInfo)=>{
//    await page.locator('h1').click();

//    await expect(page).toHaveTitle('CURA Healthcare Service');
await page.goto('https://katalon-demo-cura.herokuapp.com/');

let makeAppointmentButton = page.getByRole('link', { name: 'Make Appointment' });
await makeAppointmentButton.click();

console.log(`>> type of locator: ${typeof makeAppointmentButton}, the value of locator: ${JSON.stringify(makeAppointmentButton)}`);

let healthHeading = page.getByRole('heading', { name: 'We Care About Your Health' });
await expect(healthHeading).toBeVisible();


});            