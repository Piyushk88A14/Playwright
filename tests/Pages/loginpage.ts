import {Page, Locator} from '@playwright/test';
import { TestData } from '../testdata/testdata';
import {BasePage} from '../Pages/basepage';


export class LoginPage extends BasePage
{

    //page:Page;
    username: Locator;
    password: Locator;
    loginbutton: Locator;

    constructor(page:Page)
    {
        //this.page= page;
        super(page);
        this.username= page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginbutton = page.locator('#login-button')  ;  
    }
async openwebsite()
   {
       await this.page.goto('https://www.saucedemo.com/')
   }

   async dologin()
   {
      //await this.username.fill(TestData.logindata.username);
      //await this.password.fill(TestData.logindata.password);
      //await this.loginbutton.click();
      await this.fillInput(this.username,TestData.logindata.username);
      await this.fillInput (this.password,TestData.logindata.password);
      await this.clickElement(this.loginbutton);
      
   }

}