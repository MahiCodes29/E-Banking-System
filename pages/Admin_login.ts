//provide objects/elements and methods
import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";
//objects
export class Loginpage extends Baseclass{
    static button_admin = "xpath=//a[text()='Admin']";
    static textbox_username  = "//input[@name='uid']";
    static textbox_password = "//input[@name='password']";
    static button_Login = "//input[@value='Login']";
// methods
    static async login(username:string,password:string){
        await this.Page.locator(this.button_admin).click();
        await this.Page.locator(this.textbox_username).fill(username);
        await this.Page.locator(this.textbox_password).fill(password);
        await this.Page.locator(this.button_Login).click();
        await expect(this.Page.getByRole('link', { name: 'Logout' })).toBeVisible();
         console.log("Admin login is completed");
    }
}
