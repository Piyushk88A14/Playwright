import{test,expect} from 'playwright/test';

test('verify page title',async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    const homepagetitle = await page.title();
    console.log(homepagetitle);
    await page.waitForTimeout(20000);
    await expect(page).toHaveTitle('Swag Labs');
});

test('login test',async ({page}) =>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    
    await page.locator('#login-button').click();
    await page.waitForTimeout(20000);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    

});

