//provide objects/elements and methods
import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";
//objects
export class Logoutpage extends Baseclass{
    
    static button_Logout = "//a[text()='Logout']";
// methods
    static async logout (){
        await this.Page.locator(this.button_Logout).click();
        await expect(this.Page.getByRole('link', { name: 'Admin', exact: true })).toBeVisible();
         console.log("logout is completed");
    }
}
