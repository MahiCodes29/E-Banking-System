//provide objects/elements and methods
import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";
//objects
export class EmployeeLogout extends Baseclass{
    
    static button_logout = "//a[text()='Logout']";
// methods
    static async Logout (){
        await this.Page.locator(this.button_logout).click();
        await expect(this.Page.getByRole('link', { name: 'Employee', exact: true })).toBeVisible();
         console.log("logout is completed");
    }
}
