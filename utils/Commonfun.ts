import {Baseclass} from './Baseclass';

 export class commanfun extends Baseclass {
    // open application
    static async openApplication (url : string) {
        await this.Page.goto(url);
        console.log("Application opened successfully");

    }
    static async waitstat() {
        await this.Page.waitForTimeout(3000);
        console.log("waited for 3 seconds");
    }
 }
