import{test,expect} from '@playwright/test';

test ('test login',async ({page})=>{

    await page.goto('https://www.olx.in/');
    await page.waitForTimeout(5000);
    await context.grantPermissions(['geolocation']);
    await page.waitForTimeout(5000);
    page.getByText('Login').click()

})