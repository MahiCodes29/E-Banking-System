import {test} from '@playwright/test'
import { Baseclass } from '../utils/Baseclass'
import { commanfun } from '../utils/Commonfun'
import { customerpersonal } from '../pages/Customer_PersonalModule';
import {PersonalBanking} from '../pages/Customer_Login'

test('customer module',async({page})=>{

    Baseclass.Page=page;

   await commanfun.openApplication("https://ctcorphyd.com/EBanking_build1");
await PersonalBanking.login();

   await customerpersonal.balance();
   await customerpersonal.transactions();
   await customerpersonal.profile();
   await commanfun.waitstat();

   


});
