import { Baseclass } from "../utils/Baseclass"
import { commanfun } from "../utils/Commonfun"
import { Loginpage } from "../pages/Admin_login"
import { Branch } from "../pages/Admin_BranchesModule";
import {test} from "@playwright/test";
 
test ('branch_module', async ({ page }) => {


    Baseclass.Page = page;
    await commanfun.openApplication("https://ctcorphyd.com/EBanking_build1");
    await Loginpage.login('admin','admin');
   await Branch.add_branch();

  // await Branch.view_branches();

  //  await Branch.delete_branches();

  // await Branch.Update_Employee();
        await commanfun.waitstat();



});
