import{test,expect} from 'playwright/test';

test.describe.only('login test', ()=>{ (only will help to run a particular group and skip will help to skip the group which are not going to run)

test('valid login', async({page})=>{

await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
	})

test('invalid login', async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_dsduser');
await page.locator('#password').fill('secret_ssdauce');
await page.locator('#login-button').click();
	})

	
})

test.describe.only('login test2', ()=>{ (only will help to run a particular group and skip will help to skip the group which are not going to run)

test('valid login', async({page})=>{

await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_user');
await page.locator('#password').fill('secret_sauce');
await page.locator('#login-button').click();
	})

test('invalid login', async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('#user-name').fill('standard_dsduser');
await page.locator('#password').fill('secret_ssdauce');
await page.locator('#login-button').click();
	})

	
})



