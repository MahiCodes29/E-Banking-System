import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";

export class EmpModule extends Baseclass{
    // objects
  static button_Employees = "//a[normalize-space()='Employees']";
    static Addemployee = "//a[normalize-space()='Add Employee']";
    static selectbranch = "//select[@name='BranchID']";
    static employeeID = "//input[@name='EmployeeID']";
    static firstname = "//input[@name='FirstName']";
    static lastname = "//input[@name='LastName']";
    static email = "//input[@name='Email']";
    static Phone = "//input[@name='Phone']";
    static Position = "//input[@name='Position']";
    static Password = "//input[@name='Password']";
    static clickaddemployee = "//input[@type='submit'][@value='Add Employee']";
    static viewemployee = "//a[normalize-space()='View Employees']";
    static branch = "//input[@name='BranchID']";
    static view = "//input[@type='submit'][@value='View']";
    static deleteemployee ="//a[normalize-space()='Delete Employees']";
    static delete = "//input[@type='submit'][@value='Delete']";
    static updateemployee = "//a[normalize-space()='Update Employees']";
    static update = "//input[@type='submit'][@value='Update']";



// methods
static async add_employee() {
   await this.Page.locator(this.button_Employees).click();
    console.log("clicked on employee");
    await this.Page.locator(this.Addemployee).click();
    await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212');
    await this.Page.locator(this.employeeID).fill('1234');
    await this.Page.locator(this.firstname).fill('Karthik');
    await this.Page.locator(this.lastname).fill('G');
    await this.Page.locator(this.email).fill('karthiii@gmail.com');
    await this.Page.locator(this.Phone).fill('9988767765');
    await this.Page.locator(this.Position).fill('manager');
    await this.Page.locator(this.Password).fill('admin');
    await this.Page.locator(this.clickaddemployee).click();
    console.log("employee is added successfully");
}

    static async view_employee(){
   await this.Page.locator(this.button_Employees).click();
    await this.Page.locator(this.viewemployee).click();
    await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212'); 
    await this.Page.locator(this.view).click();
 console.log("employee view is  successfully");
    }

static async Delete_employee(){
   await this.Page.locator(this.button_Employees).click();
    await this.Page.locator(this.deleteemployee).click();
    await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212'); 
    await this.Page.locator(this.view).click();
    
   const employeeIdsToDelete = ['60993', '60991', '60992'];

for (const employeeId of employeeIdsToDelete) {
    const employeeRow = this.Page.getByRole('row').filter({ hasText: employeeId });

    this.Page.once('dialog', dialog => dialog.accept());
    await employeeRow.locator(this.delete).click();
}

    /*const employeeRow = this.Page.getByRole('row').filter({ hasText: 'anusha' });
    this.Page.once('dialog', dialog => dialog.accept());
    await employeeRow.locator(this.delete).click();

    console.log("employee id deleted successfully");*/
}
static async update_employee(){
  await this.Page.locator(this.button_Employees).click();
    await this.Page.locator(this.updateemployee).click();
    await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212'); 
    await this.Page.locator(this.view).click();
   const employeeRow = this.Page.getByRole('row').filter({ hasText: 'anusha' });
    await employeeRow.locator(this.update).click();
    await this.Page.locator(this.firstname).fill('mahi');

    await this.Page.locator(this.update).click();
    console.log("employee is updated successfully");



}
}
