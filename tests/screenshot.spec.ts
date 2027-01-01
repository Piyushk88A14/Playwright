import {test, expect} from '@playwright/test'


test('Visual' , async ({page, context})=>{

    await page.goto('https://demoblaze.com/index.html');

    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pro111');  //demouser555 //pro111
    await page.locator('#loginpassword').fill('123456');
    await page.getByRole('button', {name: 'Log in'}).click();
    await page.waitForTimeout(2000);

    //await expect(page).toHaveScreenshot('homepage1.png');
    await expect(page).toHaveScreenshot('homepage1.png'); // first it will take the screenshot because it has nothing to compare and then it will compare 

    await page.waitForTimeout(3000);
})