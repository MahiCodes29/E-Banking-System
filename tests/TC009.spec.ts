import {test} from '@playwright/test'
import { Baseclass } from '../utils/Baseclass'
import { commanfun } from '../utils/Commonfun'
import{chequemodule} from '../pages/Customer_cheque'
import {PersonalBanking} from '../pages/Customer_Login'

test('customer cheque module',async({page})=>{

    Baseclass.Page=page;

   await commanfun.openApplication("https://ctcorphyd.com/EBanking_build1");
   await PersonalBanking.login();

   await chequemodule.addchequebookrequest();
   await chequemodule.viewchequebookrequest();
   await commanfun.waitstat();

});
