import {test,expect} from '@playwright/test';


test.beforeEach('Setup',async({page})=>{ // called hooks to avoid reputation of same code and it will run before each test

await page.goto ('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
page.waitForTimeout(5000);
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();

})

test.afterEach('Tear down',async({page})=>{
await page.locator('#react-burger-menu-btn').click();
await page.locator('#logout_sidebar_link').click();
await page.waitForTimeout(3000);
})

test('login test', async({page})=>{

await expect.soft(page).toHaveURL('https://www.saucedemo.com/inventory.html'); // without soft it wont go to next line and with soft it will go to next line.
console.log('URI assesion checked');
await expect(page.getByText('Products')).toBeVisible();
console.log('Product sassesion checked');
await page.waitForTimeout(5000); // why there is extra await for waittimeout.

})

test('test',async({page})=>{
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    expect(await page.locator('.shopping_cart_link')).toBeVisible();
    await page.waitForTimeout(5000);   



})

