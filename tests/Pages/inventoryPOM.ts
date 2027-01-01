import {Page, Locator} from '@playwright/test'
import {BasePage} from '../Pages/basepage'


export class InventoryPage extends BasePage
{
    //page: Page;
    productTitle: Locator;

    constructor(page:Page)
    {
       // this.page = page;
       super(page)
        this.productTitle = page.getByText('Sauce Labs Backpack');
    }

    async clickProductTitle()
    {
      await this.productTitle.click();

    }
}