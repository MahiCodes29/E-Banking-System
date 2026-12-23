import {test} from '@playwright/test'
import { Baseclass } from '../utils/Baseclass'
import { commanfun } from '../utils/Commonfun'
import { EmployeeLogin } from '../pages/Employee_Login'
import { Banks } from '../pages/Employee_banksModule';
test('bank module',async({page})=>{

    Baseclass.Page=page;

   await commanfun.openApplication("https://ctcorphyd.com/EBanking_build1");
   await EmployeeLogin.Login();
   await Banks.view_Branhes();
   await Banks.view_Accounttypes();
   await Banks.view_Services();
   await commanfun.waitstat();
   


});
