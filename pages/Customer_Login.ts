//provide objects/elements and methods
import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";
//objects
export class PersonalBanking extends Baseclass{
    static button_Personalbanking= "xpath=//a[text()='Personal Banking']";
    static textbox_username  = "//input[@name='email'][@placeholder='Your Email']";
    static textbox_password = "//input[@name='password']";
    static button_Login = "//input[@value='Login'][@type='submit']";
    static button_Logout = "//a[normalize-space()='Logout']";
    
// methods
    static async login(){
        await this.Page.locator(this.button_Personalbanking).click();
        await this.Page.locator(this.textbox_username).fill('gowthami@gmail.com');
        await this.Page.locator(this.textbox_password).fill('admin');
        await this.Page.locator(this.button_Login).click();
        await expect(this.Page.locator(this.button_Logout)).toBeVisible();
         console.log("personal banking login is completed");
    }
    static async logout (){
        await this.Page.locator(this.button_Logout).click();
        await expect(this.Page.getByRole('link', { name: 'Personal Banking', exact: true })).toBeVisible();
        console.log("personal banking logout is completed");
    
    }
}
