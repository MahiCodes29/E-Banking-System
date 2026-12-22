import {test} from '@playwright/test'
import { Baseclass } from '../utils/Baseclass'
import { commanfun } from '../utils/Commonfun'
import { EmployeeLogin } from '../pages/Employee_Login'
import { EmployeeLogout } from '../pages/Employee_logout'

test ('Employee logout',async ({page})=>{
    Baseclass.Page = page;
    await commanfun.openApplication("https://ctcorphyd.com/EBanking_build1");
    await EmployeeLogin.Login();
    await EmployeeLogout.Logout();
})