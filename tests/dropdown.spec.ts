import {test,expect} from 'playwright/test';

test('selecting drop down', async ({page}) =>{

await page.goto('https://testautomationpractice.blogspot.com/');
//await page.locator('#country').selectOption({label:'Canada'});
//await page.locator('#country').selectOpti  on({index:5})
await page.locator('#country').selectOption({value:'canada'});
await page.waitForTimeout(5000);
})

//iframe

test('iframe', async ({page}) => {
    await page.goto('https://jqueryui.com/autocomplete/');
    const myiframe = await page.frameLocator('.demo-frame');
    await myiframe.locator('#tags').fill('java');
    await page.waitForTimeout(5000);
} )
