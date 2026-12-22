import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";

 export class EmployeeLogin extends Baseclass{
    static employee_login = "//a[normalize-space()='Employee']";
    static textbox_empid ="//input[@name='empid']";
    static textbox_password ="//input[@name='password']";
    static Login_button= "//input[@type='submit'][@value='Login']";

 
    static async Login(){
        await this.Page.locator(this.employee_login).click();
        await this.Page.locator(this.textbox_empid).fill('75695');
        await this.Page.locator(this.textbox_password).fill('admin');
        await this.Page.locator(this.Login_button).click();
        await expect(this.Page.getByRole('link', { name: 'Logout' })).toBeVisible();
        console.log("login successful");


    }
 }
