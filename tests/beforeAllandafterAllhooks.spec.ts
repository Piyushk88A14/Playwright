import {test,expect,Page} from '@playwright/test';
//Fixture	What you get page	A fresh page, in its own new context, for each test context	The isolated browser context that page belongs to
//browser	The shared browser instance (one per worker) request	An API client for making HTTP calls
//browserName	'chromium', 'firefox' or 'webkit'
let page:Page;
let context;
test.beforeAll('Setup',async({browser})=>{ // called hooks to avoid reputation of same code and it will run before each test
context =await browser.newContext(); // Created with browser.newContext().
//Behaves like a fresh incognito profile: it has its own cookies, localStorage, sessionStorage, cache, permissions, and so on.
//browser is the actual browser process, and a context is an isolated session running inside it. One browser can host many contexts.

page = await context.newPage();  // // Page and POM are not same. 
await page.goto ('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
page.waitForTimeout(5000);
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();

})

test.afterAll('Tear down',async()=>{
await page.locator('#react-burger-menu-btn').click();
await page.locator('#logout_sidebar_link').click();
await page.waitForTimeout(3000);
})

test('login test', async({})=>{

await expect.soft(page).toHaveURL('https://www.saucedemo.com/inventory.html'); // without soft it wont go to next line and with soft it will go to next line.
console.log('URI assesion checked');
await expect(page.getByText('Products')).toBeVisible();
console.log('Product sassesion checked');
await page.waitForTimeout(5000); // why there is extra await for waittimeout.

})

test('test',async({})=>{
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    expect(await page.locator('.shopping_cart_link')).toBeVisible();
    await page.waitForTimeout(5000);   



})

