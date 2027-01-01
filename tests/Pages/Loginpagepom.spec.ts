import {test, expect} from '@playwright/test';
import { LoginPage } from '../Pages/loginpage.ts';
import { InventoryPage } from '../Pages/inventoryPOM.ts';
import { ScreenshotUtil  } from '../utils/screenshotutils.ts';

test('Validate Login' , async ({page})=>{

    const loginpage = new LoginPage(page);
    await loginpage.openwebsite();
    await loginpage.dologin();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await ScreenshotUtil.takescreenshot(page, 'ValidateLogin');
    await page.waitForTimeout(5000);
})