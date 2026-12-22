import {test} from '@playwright/test';
import { Baseclass } from '../utils/Baseclass';
import { commanfun } from '../utils/Commonfun';
import {PersonalBanking} from '../pages/Customer_Login'

test ('Personal login and logout', async ({page})=> {
    //assign page refrence to baseclass
     Baseclass.Page = page;
     //test steps
     await commanfun.openApplication('https://ctcorphyd.com/EBanking_build1');
     await commanfun.waitstat();
     await PersonalBanking.login();
    await commanfun.waitstat();
    await PersonalBanking.logout();
    await commanfun.waitstat();
    
});

