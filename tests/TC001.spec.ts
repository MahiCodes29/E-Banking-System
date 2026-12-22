import {test} from '@playwright/test';
import { Baseclass } from '../utils/Baseclass';
import { commanfun } from '../utils/Commonfun';
import { Loginpage } from '../pages/Admin_login';
import { Logoutpage } from '../pages/Admin_logout';

test ('Admin login and logout', async ({page})=> {
    //assign page refrence to baseclass
     Baseclass.Page = page;
     //test steps
     await commanfun.openApplication('https://ctcorphyd.com/EBanking_build1');
     await commanfun.waitstat();
     await Loginpage.login('admin','admin');
    await commanfun.waitstat();
    await Logoutpage.logout();
    
});

