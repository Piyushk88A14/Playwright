
export class ScreenshotUtil
{
  static async takescreenshot(page:Page, title:string)
  {
     await page.screenshot({path: `${title}.png`})

  }

}
    