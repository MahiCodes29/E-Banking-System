import {test} from '@playwright/test'
import { Baseclass } from '../utils/Baseclass'
import { commanfun } from '../utils/Commonfun'
import { EmployeeLogin } from '../pages/Employee_Login'
import {CustomerModule} from '../pages/Employee_CustomerModule'

test('customermodule',async({page})=>{

    Baseclass.Page=page;

   await commanfun.openApplication("https://ctcorphyd.com/EBanking_build1");
   await EmployeeLogin.Login();
await CustomerModule.Add_customer();
   //await commanfun.waitstat();
   //await CustomerModule.View_customers();
   //await CustomerModule.Delet_customer();
   //await CustomerModule.Update_customer();


});
