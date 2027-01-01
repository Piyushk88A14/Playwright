import {test, expect} from '@playwright/test'
/*
following lines need to add in playwright config to avoid login after each step
projects: [
    {
       name: 'authsetup',
       testMatch: 'auth.setup.ts'

    },

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
           storageState: 'authuser.json'
       },
       dependencies: ['authsetup']
    },


    */
test('Validate PageTitle', async ({page})=>{
    
    await page.goto('https://www.saucedemo.com/inventory.html')
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.getByText('Sauce Labs Backpack').click();
    await page.waitForTimeout(5000);
})

test('Add Cart', async ({page})=>{

    await page.goto('https://www.saucedemo.com/inventory.html')
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.waitForTimeout(5000);
})