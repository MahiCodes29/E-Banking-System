# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC005.spec.ts >> customermodule
- Location: tests\TC005.spec.ts:7:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//a[normalize-space()=\'Customer\']')

```

# Page snapshot

```yaml
- generic [active] [ref=f8e1]: "Error executing statement: Duplicate entry 'raji@gmail.com' for key 'Email'"
```

# Test source

```ts
  1  | import { Baseclass } from "../utils/Baseclass";
  2  | import { expect } from "@playwright/test";
  3  | 
  4  | export class CustomerModule extends Baseclass{
  5  | 
  6  |     static customer_button ="//a[normalize-space()='Customer']";
  7  |     static add_customer ="//a[normalize-space()='Add Custmer']";
  8  | 
  9  |     static AccountID = "//input[@name='AccountID']";
  10 |     static FirstName = "//input[@name='FirstName']";
  11 |     static LastName = "//input[@name='LastName']";
  12 |     static email = "//input[@name='Email']";
  13 |     static Phone = "//input[@name='Phone']";
  14 |     static Address = "//input[@name='Address']";
  15 |     static City = "//input[@name='City']";
  16 |     static State = "//input[@name='State']";
  17 |     static ZipCode = "//input[@name='ZipCode']";
  18 |     static Password = "//input[@name='Password']";
  19 |     static AccountType = "//select[@name='AccountType']";
  20 |     static Balance = "//input[@name='Balance']";
  21 |     static addemployee = "//input[@type='submit'][@value='Create Account']";
  22 |     static view_customers ="//a[normalize-space()='View Customers']";
  23 |     static customer_account = "//input[@name='account']";
  24 |     static get_customer_data = "//input[@type='submit'][@value='Get Data']";
  25 |     static delete_customers ="//a[normalize-space()='Delete Customers']";
  26 |     static delete = "//input[@type='submit'][@value='Delete']";
  27 |     static update_customers ="//a[normalize-space()='Update Customers']";
  28 |     static update = "//input[@type='submit'][@value='Update']";
  29 |     static updateaccount = "//input[@type='submit'][@value='Update Account']";
  30 | 
  31 | 
  32 |     static  async Add_customer(){
  33 |         await this.Page.locator(this.customer_button).click();
  34 |         await this.Page.locator(this.add_customer).click();
  35 |         await this.Page.locator(this.FirstName).fill('raji');
  36 |         await this.Page.locator(this.LastName).fill('I');
  37 |         await this.Page.locator(this.email).fill('raji@gmail.com');
  38 |         await this.Page.locator(this.Phone).fill('9976654565');
  39 |         await this.Page.locator(this.Address).fill('Achanta');
  40 |         await this.Page.locator(this.City).fill('Palakollu');
  41 |         await this.Page.locator(this.State).fill('Andhra Pradhesh');
  42 |         await this.Page.locator(this.ZipCode).fill('5463536');
  43 |         await this.Page.locator(this.Password).fill('admin');
  44 |         await this.Page.locator(this.AccountType).selectOption('Savings');
  45 |         await this.Page.locator(this.Balance).fill('20000');
  46 |         await this.Page.locator(this.addemployee).click();
  47 |         console.log("customer is added succefsully");
  48 |     
  49 |     }
  50 |     static async View_customers(){
  51 |         await this.Page.locator(this.customer_button).click();
  52 |         await this.Page.locator(this.view_customers).click();
  53 |         await this.Page.locator(this.customer_account).fill('112233')
  54 |         await this.Page.locator(this.get_customer_data).click();
  55 |         await expect(this.Page.getByRole('row').filter({ has: this.Page.getByText('112233', { exact: true }) })).toBeVisible();
  56 |         console.log("view is successfull");
  57 |     }
  58 |     static async Delet_customer(){
  59 |         const accountId = await this.Add_customer();
> 60 |         await this.Page.locator(this.customer_button).click();
     |                                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  61 |         await this.Page.locator(this.delete_customers).click();
  62 | /*const accountIdsToDelete = ['13322443', '13717585'];
  63 | 
  64 | for (const accountId of accountIdsToDelete) {
  65 |     const customerRow = this.Page.getByRole('row').filter({
  66 |         has: this.Page.getByText(accountId, { exact: true })
  67 |     });
  68 | 
  69 |     this.Page.once('dialog', dialog => dialog.accept());
  70 |     await customerRow.locator(this.delete).click();
  71 |     console.log(`Customer ${accountId} is deleted`);
  72 | }*/
  73 | const branchRow = this.Page.getByRole('row').filter({ hasText: '112233'});
  74 |     this.Page.once('dialog', dialog => dialog.accept());
  75 |     await branchRow.locator(this.delete).click();
  76 |     console.log(`Customer is deleted`);
  77 | 
  78 | 
  79 |     }
  80 |     static async Update_customer (){
  81 |      await this.Page.locator(this.customer_button).click();
  82 |         await this.Page.locator(this.update_customers).click();
  83 |         const customerRow = this.Page.getByRole('row').filter({ hasText: 'raji'});
  84 |         await customerRow.locator(this.update).click();
  85 |         await this.Page.locator(this.FirstName).fill('mahi');
  86 |         await this.Page.locator(this.updateaccount).click();
  87 |         await expect(this.Page.getByText('mahi', { exact: true })).toBeVisible();
  88 | 
  89 |     console.log(`Customer is updated`);
  90 | 
  91 |     }
  92 | }
  93 | 
```