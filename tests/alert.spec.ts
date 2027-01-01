import {test,expect} from '@playwright/test'

test('Alert Test', async ({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/');

page.on('dialog',async dialog =>{

    console.log(dialog.message());
    await page.waitForTimeout(5000);
    //await dialog.dismiss();
    await dialog.accept();
    
})
    await page.locator('#confirmBtn').click();
    await page.waitForTimeout(5000);
})