import { test,expect } from "playwright/test";

test('test table', async({page})=>{
await page.goto('https://www.testmuai.com/selenium-playground/table-sort-search-demo/');
const headers = page.locator('table thead tr th'); // header holds the htlml element
console.log(await headers.count());
const headercount = await headers.count();
/*for(let i = 0;i<headercount; i++)
{
    let heading = await headers.nth(i).textContent(); // multiple locator can be extracted  using nth and take out context using textco
    console.log(heading);
}*/
    const headings:string[] = await headers.allTextContents();

    for(let i=0; i<headings.length; i++)
    {
        console.log(headings[i]);
    }
    
        const rows = page.locator ('table tbody tr');
        console.log(await rows.count());
        const rowcount = await rows.count();
          for(let i=0; i<rowcount; i++)
    {
        const celldata = await rows.nth(i).locator('td').nth(0).textContent();
        console.log(celldata);
    }
        await page.waitForTimeout(5000);
})