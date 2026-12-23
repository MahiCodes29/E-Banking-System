import { Baseclass } from "../utils/Baseclass";

export class Banks extends Baseclass{
    static button_banks = "//a[normalize-space()='Banks']"
    static view_branches ="//a[normalize-space()='View Branches']"
    static view_accounttypes="//a[normalize-space()='View Account Types']"
    static view_services ="//a[normalize-space()='View Services']"

    static async view_Branhes (){
        await this.Page.locator(this.button_banks).click();
        await this.Page.locator(this.view_branches).click();
        console.log("All the branches are visible")
    
    }
    static async view_Accounttypes (){
        await this.Page.locator(this.button_banks).click();
        await this.Page.locator(this.view_accounttypes).click();
        console.log("All the Account types are visible")
    
    }
    static async view_Services (){
        await this.Page.locator(this.button_banks).click();
        await this.Page.locator(this.view_services).click();
        console.log("All the services are visible")
    
    }
}