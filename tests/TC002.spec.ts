import { test } from '@playwright/test';
import { Baseclass } from '../utils/Baseclass';
import { commanfun } from '../utils/Commonfun';
import { Loginpage } from '../pages/Admin_login';
import { EmpModule } from '../pages/Admin_EmployeeModule';
test('Employee module', async ({ page }) => {

    // assign page reference to Baseclass
    Baseclass.Page = page;

    // test steps
    
    await commanfun.openApplication('https://ctcorphyd.com/EBanking_build1');
     await Loginpage.login('admin','admin');
    //await EmpModule.add_employee();
  //  await EmpModule.Delete_employee();
  //  await EmpModule.update_employee();
 await EmpModule.view_employee();
 //   await commanfun.waitstat();
});
