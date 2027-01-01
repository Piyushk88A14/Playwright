import {Page} from '@playwright/test'
/*
export async static takescreenshot()
{
	static await page takescreenshot(page:Page,title:string) // static is created because no nneed to create object
	{
	await page.screenshot({path: `${title}.png`})
	}
}
*/

export class ScreenshotUtil
{
  static async takescreenshot(page:Page, title:string)
  {
     await page.screenshot({path: `${title}.png`})

  }

}


