import { Baseclass } from "../utils/Baseclass";
import { expect } from "@playwright/test";

export class CustomerModule extends Baseclass{

    static customer_button ="//a[normalize-space()='Customer']";
    static add_customer ="//a[normalize-space()='Add Custmer']";

    static AccountID = "//input[@name='AccountID']";
    static FirstName = "//input[@name='FirstName']";
    static LastName = "//input[@name='LastName']";
    static email = "//input[@name='Email']";
    static Phone = "//input[@name='Phone']";
    static Address = "//input[@name='Address']";
    static City = "//input[@name='City']";
    static State = "//input[@name='State']";
    static ZipCode = "//input[@name='ZipCode']";
    static Password = "//input[@name='Password']";
    static AccountType = "//select[@name='AccountType']";
    static Balance = "//input[@name='Balance']";
    static addemployee = "//input[@type='submit'][@value='Create Account']";
    static view_customers ="//a[normalize-space()='View Customers']";
    static customer_account = "//input[@name='account']";
    static get_customer_data = "//input[@type='submit'][@value='Get Data']";
    static delete_customers ="//a[normalize-space()='Delete Customers']";
    static delete = "//input[@type='submit'][@value='Delete']";
    static update_customers ="//a[normalize-space()='Update Customers']";
    static update = "//input[@type='submit'][@value='Update']";
    static updateaccount = "//input[@type='submit'][@value='Update Account']";


    static  async Add_customer(){
        await this.Page.locator(this.customer_button).click();
        await this.Page.locator(this.add_customer).click();
        await this.Page.locator(this.FirstName).fill('mahi');
        await this.Page.locator(this.LastName).fill('k');
        await this.Page.locator(this.email).fill('mahi@gmail.com');
        await this.Page.locator(this.Phone).fill('9976654565');
        await this.Page.locator(this.Address).fill('Achanta');
        await this.Page.locator(this.City).fill('Palakollu');
        await this.Page.locator(this.State).fill('Andhra Pradhesh');
        await this.Page.locator(this.ZipCode).fill('5463536');
        await this.Page.locator(this.Password).fill('admin');
        await this.Page.locator(this.AccountType).selectOption('Savings');
        await this.Page.locator(this.Balance).fill('20000');
        await this.Page.locator(this.addemployee).click();
        console.log("customer is added succefsully");
    
    }
    static async View_customers(){
        await this.Page.locator(this.customer_button).click();
        await this.Page.locator(this.view_customers).click();
        await this.Page.locator(this.customer_account).fill('112233')
        await this.Page.locator(this.get_customer_data).click();
        await expect(this.Page.getByRole('row').filter({ has: this.Page.getByText('112233', { exact: true }) })).toBeVisible();
        console.log("view is successfull");
    }
    static async Delet_customer(){
        const accountId = await this.Add_customer();
        await this.Page.locator(this.customer_button).click();
        await this.Page.locator(this.delete_customers).click();
/*const accountIdsToDelete = ['13322443', '13717585'];

for (const accountId of accountIdsToDelete) {
    const customerRow = this.Page.getByRole('row').filter({
        has: this.Page.getByText(accountId, { exact: true })
    });

    this.Page.once('dialog', dialog => dialog.accept());
    await customerRow.locator(this.delete).click();
    console.log(`Customer ${accountId} is deleted`);
}*/
const branchRow = this.Page.getByRole('row').filter({ hasText: '112233'});
    this.Page.once('dialog', dialog => dialog.accept());
    await branchRow.locator(this.delete).click();
    console.log(`Customer is deleted`);


    }
    static async Update_customer (){
     await this.Page.locator(this.customer_button).click();
        await this.Page.locator(this.update_customers).click();
        const customerRow = this.Page.getByRole('row').filter({ hasText: 'raji'});
        await customerRow.locator(this.update).click();
        await this.Page.locator(this.FirstName).fill('mahi');
        await this.Page.locator(this.updateaccount).click();
        await expect(this.Page.getByText('mahi', { exact: true })).toBeVisible();

    console.log(`Customer is updated`);

    }
}
