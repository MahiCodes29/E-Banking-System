import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";

export class customerpersonal extends Baseclass{
    static button_balance = "//a[normalize-space()='Balance']"
    static view_balance ="//a[normalize-space()='View Balance']"
    static button_transactions = "//a[normalize-space()='Transactions']"
    static button_profile ="//a[normalize-space()='Profile']"

    static async balance (){
        await this.Page.locator(this.button_balance).click();
        await this.Page.locator(this.view_balance).click();
        await expect(this.Page.getByRole('heading').first()).toBeVisible();
        console.log("account balance is visible")
    
    }
    static async transactions (){
        await this.Page.locator(this.button_transactions).click();
        await expect(this.Page.getByRole('heading').first()).toBeVisible();
        console.log("All transactions are visible")
    
    }
    static async profile (){
        await this.Page.locator(this.button_profile).click();
        await expect(this.Page.getByRole('heading').first()).toBeVisible();
        console.log("profile is visible")
    
    }
}
