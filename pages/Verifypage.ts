//verification methods related to whole application
import { expect } from "@playwright/test";
import { Baseclass } from "../utils/Baseclass";

export class Verifypage extends Baseclass{
    // verify page title
    static async Verifypagetitle(expectedtitle:string){
        await expect(this.Page).toHaveTitle(expectedtitle);
         console.log("verification is completed");
    }
    
    
}
