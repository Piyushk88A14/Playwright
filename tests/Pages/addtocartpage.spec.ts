import { expect} from '@playwright/test';
import { LoginPage } from '../Pages/loginpage';
import { InventoryPage } from '../Pages/inventoryPOM';
import { ProductDetailPage } from '../Pages/productdetailspage';
import {test} from '../../POMFixtures/PageObjectFixture';

test('Add To Cart', async ({page, loginpage, inventorypage})=>{

    //const loginpage = new LoginPage(page);
    await loginpage.openwebsite();
    await loginpage.dologin();
    //const inventorypage = new InventoryPage(page);
    await inventorypage.clickProductTitle();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    const productdetailspage = new ProductDetailPage(page);
    await productdetailspage.clickAddtoCart();
    await expect(productdetailspage.cartcounter).toHaveText('1');
    await productdetailspage.clickCartIcon();
    await page.waitForTimeout(5000);

})