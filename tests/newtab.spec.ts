import{test, expect} from 'playwright/test' ;

test ('New Tabs', async ({page,context}) =>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
const pagepromise = context.waitForEvent('page');
await page.getByRole('link',{name:'OrangeHRM, Inc'}).click();
const page2 = await pagepromise;
console.log(await page.title());
console.log(await page2.title());

})

