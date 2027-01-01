import {test, expect} from '@playwright/test';
import { LoginPage } from '../Pages/loginpage';
import { InventoryPage } from '../Pages/inventoryPOM';
import { ProductDetailPage } from '../Pages/productdetailspage';
import{ CartPage } from '../Pages/cartpage';
import { CheckoutOne } from '../Pages/Checkout'; 


test('All', async ({page})=>{

    const loginpage = new LoginPage(page);
    await loginpage.openwebsite();
    await loginpage.dologin();
    const inventorypage = new InventoryPage(page);
    await inventorypage.clickProductTitle();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    const productdetailspage = new ProductDetailPage(page);
    await productdetailspage.clickAddtoCart();
    await expect(productdetailspage.cartcounter).toHaveText('1');
    await productdetailspage.clickCartIcon();
    const cartpage = new CartPage(page);
    await cartpage.clickCheckout();
    const checkOut = new CheckoutOne(page);
    await checkOut.fillCheckoutInfo();
    await page.waitForTimeout(5000);

});