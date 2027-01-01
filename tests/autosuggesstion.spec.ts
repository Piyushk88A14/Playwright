import {test, expect} from '@playwright/test';

test('AutoSuggest Validation',  async({page})=>{

await page.goto('https://www.youtube.com/watch?v=FzOjUtANYEQ&t=1813s');

await page.getByPlaceholder('Search').fill('playwright');
await page.waitForSelector('.ytSuggestionComponentLeftContainer'); //waiting
const allsugestion = page.locator('.ytSuggestionComponentLeftContainer'); // will store list of elements 
const suggestionTexts = await allsugestion.allTextContents();

for (let i=0; i<suggestionTexts.length;i++)
{

    console.log(suggestionTexts[i]);
    expect(suggestionTexts[i]).toContain('playwright');

}
await page.waitForTimeout(5000);
})