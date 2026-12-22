import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";

export class chequemodule extends Baseclass{
    static button_Cheques = "//a[normalize-space()='Cheques']"
    static Add_ChequeBook_Request ="//a[normalize-space()='Add Cheque Book Request']"
    static chequeleaves = "//input[@name='leaves']"
    static address ="[name='adrs']"
    static button_submit="//input[@type='submit'][@value='submit']"
    static view_ChequeBook_Request ="//a[normalize-space()='View Cheque Book Request']"


    static async addchequebookrequest (){
        await this.Page.locator(this.button_Cheques).click();
        await this.Page.locator(this.Add_ChequeBook_Request).click();
         await this.Page.locator(this.chequeleaves).fill('10');
        await this.Page.locator(this.address).fill('Bhimavaram');
        await this.Page.locator(this.button_submit).click();
        await expect(this.Page.getByRole('heading').first()).toBeVisible();

        console.log("add cheque book request is submitted");
    
    }
    static async viewchequebookrequest (){
        await this.Page.locator(this.button_Cheques).click();
        await this.Page.locator(this.view_ChequeBook_Request).click();
        await expect(this.Page.getByRole('table')).toBeVisible();
        

        console.log("cheque book request view is opened");
    
    }
    
}
