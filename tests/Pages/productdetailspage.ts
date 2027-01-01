import {Page, Locator} from '@playwright/test'

export class ProductDetailPage
{

    page: Page;
    addtocart: Locator;
    cartcounter: Locator;
    carticon: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.addtocart = page.locator('#add-to-cart');
        this.cartcounter = page.locator('.shopping_cart_badge');
        this.carticon = page.locator('.shopping_cart_link');
    }

    async clickAddtoCart()
    {
        this.addtocart.click();
    }

    async clickCartIcon()
    {
        this.carticon.click();
    }
    
}