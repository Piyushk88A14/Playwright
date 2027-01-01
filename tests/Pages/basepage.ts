import {Page, Locator} from '@playwright/test'

export class BasePage
{
  page: Page;

  constructor(page:Page)
  {
    this.page = page;
  }  
  
async clickElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }
async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }
    
}