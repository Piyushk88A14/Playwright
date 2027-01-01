import {Page, Locator} from '@playwright/test';
import { LoginPage } from '../Pages/loginpage';
import { TestData } from '../testdata/testdata';
import { BasePage } from '../Pages/basepage';
import { InventoryPage } from '../Pages/inventoryPOM';
import { ProductDetailPage } from '../Pages/productdetailspage';

export class CheckoutOne extends BasePage
{
   //page: Page;
   firstname: Locator;
   lastname: Locator;
   zipcode: Locator;
   continuebutton: Locator

   constructor(page:Page)
   { 
    //this.page = page;
    super(page)
    this.firstname = page.getByPlaceholder('First Name');
    this.lastname = page.getByPlaceholder('Last Name');
    this.zipcode = page.getByPlaceholder('Zip/Postal Code');
    this.continuebutton = page.locator('#continue');
   }

   
   async fillCheckoutInfo()
   {
        await this.firstname.fill(TestData.checkoutdata.firstname);
        await this.lastname.fill(TestData.checkoutdata.lastname);
        await this.zipcode.fill(TestData.checkoutdata.zipcode);
        await this.continuebutton.click();
   }

}