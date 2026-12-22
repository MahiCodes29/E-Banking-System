import { Baseclass } from "../utils/Baseclass";

export class Branch extends Baseclass{
    static button_branches = "//a[normalize-space()='Branches']";
    static add_branches = "//a[normalize-space()='Add Branches']";

    static branchID = "//input[@name='BranchID']";
    static BranchName = "//input[@name='BranchName']";
    static BranchAddress = "//input[@name='BranchAddress']";
    static BranchCity = "//input[@name='BranchCity']";
    static BranchState = "//input[@name='BranchState']";
    static BranchZipCode = "//input[@name='BranchZipCode']";
    static BranchPhone = "//input[@name='BranchPhone']";
    static add = "//input[@type='submit'][@value='Add Branch']";
    static View_Branches = "//a[normalize-space()='View Branches']";
    static Delete_Branches = "//a[normalize-space()='Delete Branches']";
    static delete_Branch = "//a[contains(@href, 'del_branch.php?bid=')]";
    static update_branches = "//a[normalize-space()='Update Branches']";
    static update_button = "//a[contains(@href, 'updt_branch.php?bid=')]";
    static update = "//input[@type='submit'][@value='Update']";



static async add_branch(){
    await this.Page.locator(this.button_branches).click();
    await this.Page.locator(this.add_branches).click();
    await this.Page.locator(this.branchID).fill('1212344');
    await this.Page.locator(this.BranchName).fill('statebank');
    await this.Page.locator(this.BranchAddress).fill('Eluru');
    await this.Page.locator(this.BranchCity).fill('Bhimavaram');
    await this.Page.locator(this.BranchState).fill('andhra pradhesh');
    await this.Page.locator(this.BranchZipCode).fill('534202');
    await this.Page.locator(this.BranchPhone).fill('9988765676');
    await this.Page.locator(this.add).click();

    console.log("branch is added successfully");
}
   static async view_branches(){
    await this.Page.locator(this.button_branches).click();
    await this.Page.locator(this.View_Branches).click();
    
   console.log("view of all branches");

   }
   static async delete_branches(){
   await this.Page.locator(this.button_branches).click();
    await this.Page.locator(this.Delete_Branches).click();


  /* const branchIdsToDelete = ['75694', '75696'];

for (const branchId of branchIdsToDelete) {
    const branchRow = this.Page.getByRole('row').filter({ hasText: branchId });

    this.Page.once('dialog', dialog => dialog.accept());
    await branchRow.locator(this.delete_Branch).click();
}*/

   const branchRow = this.Page.getByRole('row').filter({ hasText: 'Eluru' });
    this.Page.once('dialog', dialog => dialog.accept());
    await branchRow.locator(this.delete_Branch).click();

    console.log("branch is deleted successfully");

   }
   static async Update_Employee(){
    await this.Page.locator(this.button_branches).click();
    await this.Page.locator(this.update_branches).click();
    const branchRow = this.Page.getByRole('row').filter({ hasText: 'statebank' });
    this.Page.once('dialog', dialog => dialog.accept());
    await branchRow.locator(this.update_button).click();
    await this.Page.locator(this.BranchName).fill('canada');
    await this.Page.locator(this.update).click();
    console.log("branch name is updated successfully");


   }
}
