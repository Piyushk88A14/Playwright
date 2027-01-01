import {Page, Locator} from '@playwright/test'
import { BasePage } from '../Pages/basepage';
import { InventoryPage } from '../Pages/inventoryPOM';
import { ProductDetailPage } from '../Pages/productdetailspage';

export class CartPage extends BasePage
{
   //page: Page;
   checkout: Locator;


   constructor(page:Page)
   {
    //this.page = page;
    super(page);
    this.checkout = page.getByRole('button', {name: "Checkout"});
   }

   async clickCheckout()
   {
    await this.checkout.click();
   }


}
