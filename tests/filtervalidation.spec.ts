import {test, expect} from '@playwright/test';

test('Filter Validattion' , async ({page})=>{

    await page.goto('https://bstackdemo.com/')

    await page.getByText('Google').click();

     await page.waitForTimeout(3000);

    const allTitleElements = depage.locator('.shelf-item__title');

    const titleTexts = await allTitleElements.allTextContents();

    for(let i=0; i < titleTexts.length; i++)
    {
        console.log(titleTexts[i]);
        expect(titleTexts[i]).toContain('Pixel');
    }

    await page.waitForTimeout(5000);
})