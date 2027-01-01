import{test,expect} from 'playwright/test';

test ('Maximize',async ({page})=>{
await page.setViewportSize({width:1316, height:674}); // how to find maximum height and width of browser. 
await page.goto('https://testautomationpractice.blogspot.com/');
//page.mouse.wheel(0,500); // in mouse are values  provided in pixel ? yes . 0 is horizontal and 800 is vertical (positive = down, negative = up).. By default the cursor sits at (0, 0), so it scrolls the main page.
//const submitelement = await page.getByText('gender'); // scroll by text 
//await submitelement.scrollIntoViewIfNeeded();
await page.waitForTimeout(5000); 
await page.evaluate(()=>{
    window.scrollTo(0,document.body.scrollHeight);
})
await page.waitForTimeout(5000);

})


