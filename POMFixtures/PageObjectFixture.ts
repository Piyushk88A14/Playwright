import {test as base , Page} from '@playwright/test'
import {LoginPage} from '../tests/Pages/loginpage'
import {InventoryPage} from '../tests/Pages/inventoryPOM'
 
 type ObjectsFixture =
{

	loginpage: LoginPage;
	inventorypage: InventoryPage;
};

export const test = base.extend<ObjectsFixture>({
	loginpage: async({page},use)=>{
	await use(new LoginPage(page));
	},

	inventorypage: async ({page}, use)=>{
	await use(new InventoryPage(page));
	} ,

})
