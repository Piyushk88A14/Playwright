import {expect} from '@playwright/test';
import{test} from '../tests/fixtures/loginfixture';

test('login test',async({loggedinpage})=>{

     await expect(loggedinpage).toHaveURL('https://www.saucedemo.com/inventory.html');

    await loggedinpage.getByText('Sauce Labs Fleece Jacket').click();

    await expect(loggedinpage.getByText('Sauce Labs Fleece Jacket')).toBeVisible();
   
    await loggedinpage.waitForTimeout(5000);
})

test('Validate PageTitle', async ({loggedinpage})=>{
    
    await loggedinpage.goto('https://www.saucedemo.com/inventory.html')
    await expect(loggedinpage).toHaveURL('https://www.saucedemo.com/inventory.html');
    await loggedinpage.getByText('Sauce Labs Backpack').click();
    await loggedinpage.waitForTimeout(5000);
})

test('Add Cart', async ({loggedinpage})=>{

    await loggedinpage.goto('https://www.saucedemo.com/inventory.html')
    await expect(loggedinpage).toHaveURL('https://www.saucedemo.com/inventory.html');
    await loggedinpage.locator('#add-to-cart-sauce-labs-backpack').click();
    await loggedinpage.waitForTimeout(5000);
})