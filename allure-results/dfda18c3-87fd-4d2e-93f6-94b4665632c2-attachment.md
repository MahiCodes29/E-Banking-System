# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC005.spec.ts >> customermodule
- Location: tests\TC005.spec.ts:7:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('112233', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('112233', { exact: true }) with timeout 5000ms
  - waiting for getByText('112233', { exact: true })

```

```yaml
- text: "Error executing statement: Duplicate entry '112233' for key 'PRIMARY'"
```

# Test source

```ts
  1   | import { Baseclass } from "../utils/Baseclass";
  2   | import { expect } from "@playwright/test";
  3   | 
  4   | export class CustomerModule extends Baseclass{
  5   | 
  6   |     static customer_button ="//a[normalize-space()='Customer']";
  7   |     static add_customer ="//a[normalize-space()='Add Custmer']";
  8   | 
  9   |     static AccountID = "//input[@name='AccountID']";
  10  |     static FirstName = "//input[@name='FirstName']";
  11  |     static LastName = "//input[@name='LastName']";
  12  |     static email = "//input[@name='Email']";
  13  |     static Phone = "//input[@name='Phone']";
  14  |     static Address = "//input[@name='Address']";
  15  |     static City = "//input[@name='City']";
  16  |     static State = "//input[@name='State']";
  17  |     static ZipCode = "//input[@name='ZipCode']";
  18  |     static Password = "//input[@name='Password']";
  19  |     static AccountType = "//select[@name='AccountType']";
  20  |     static Balance = "//input[@name='Balance']";
  21  |     static addemployee = "//input[@type='submit'][@value='Create Account']";
  22  |     static view_customers ="//a[normalize-space()='View Customers']";
  23  |     static customer_account = "//input[@name='account']";
  24  |     static get_customer_data = "//input[@type='submit'][@value='Get Data']";
  25  |     static delete_customers ="//a[normalize-space()='Delete Customers']";
  26  |     static delete = "//input[@type='submit'][@value='Delete']";
  27  |     static update_customers ="//a[normalize-space()='Update Customers']";
  28  |     static update = "//input[@type='submit'][@value='Update']";
  29  |     static updateaccount = "//input[@type='submit'][@value='Update Account']";
  30  | 
  31  | 
  32  | 
  33  | 
  34  | 
  35  |     static  async Add_customer(accountId = '112233'){
  36  |         await this.Page.locator(this.customer_button).click();
  37  |         await this.Page.locator(this.add_customer).click();
  38  |         await this.Page.locator(this.AccountID).fill(accountId)
  39  |         await this.Page.locator(this.FirstName).fill('gowthami');
  40  |         await this.Page.locator(this.LastName).fill('Naidu');
  41  |         await this.Page.locator(this.email).fill('gowthami@gmail.com');
  42  |         await this.Page.locator(this.Phone).fill('9976654565');
  43  |         await this.Page.locator(this.Address).fill('Achanta');
  44  |         await this.Page.locator(this.City).fill('Palakollu');
  45  |         await this.Page.locator(this.State).fill('Andhra Pradhesh');
  46  |         await this.Page.locator(this.ZipCode).fill('5463536');
  47  |         await this.Page.locator(this.Password).fill('admin');
  48  |         await this.Page.locator(this.AccountType).selectOption('Savings');
  49  |         await this.Page.locator(this.Balance).fill('20000');
  50  |         await this.Page.locator(this.addemployee).click();
> 51  |         await expect(this.Page.getByText(accountId, { exact: true })).toBeVisible();
      |                                                                       ^ Error: expect(locator).toBeVisible() failed
  52  |         console.log("customer is added succefsully");
  53  |         return accountId;
  54  |     
  55  |     }
  56  |     static async View_customers(){
  57  |         await this.Page.locator(this.customer_button).click();
  58  |         await this.Page.locator(this.view_customers).click();
  59  |         await this.Page.locator(this.customer_account).fill('112233')
  60  |         await this.Page.locator(this.get_customer_data).click();
  61  |         await expect(this.Page.getByRole('row').filter({ has: this.Page.getByText('112233', { exact: true }) })).toBeVisible();
  62  |         console.log("view is successfull");
  63  |     }
  64  |     static async Delet_customer(){
  65  |         const accountId = await this.Add_customer();
  66  |         await this.Page.locator(this.customer_button).click();
  67  |         await this.Page.locator(this.delete_customers).click();
  68  | /*const accountIdsToDelete = ['13322443', '13717585'];
  69  | 
  70  | for (const accountId of accountIdsToDelete) {
  71  |     const customerRow = this.Page.getByRole('row').filter({
  72  |         has: this.Page.getByText(accountId, { exact: true })
  73  |     });
  74  | 
  75  |     this.Page.once('dialog', dialog => dialog.accept());
  76  |     await customerRow.locator(this.delete).click();
  77  |     console.log(`Customer ${accountId} is deleted`);
  78  | }*/
  79  | const branchRow = this.Page.getByRole('row').filter({ has: this.Page.getByText(accountId, { exact: true }) });
  80  |     this.Page.once('dialog', dialog => dialog.accept());
  81  |     await branchRow.locator(this.delete).click();
  82  |     await expect(branchRow).toHaveCount(0);
  83  |     console.log(`Customer is deleted`);
  84  | 
  85  | 
  86  |     }
  87  |     static async Update_customer (){
  88  |      const accountId = await this.Add_customer();
  89  |      await this.Page.locator(this.customer_button).click();
  90  |         await this.Page.locator(this.update_customers).click();
  91  |         const customerRow = this.Page.getByRole('row').filter({ has: this.Page.getByText(accountId, { exact: true }) });
  92  |         await customerRow.locator(this.update).click();
  93  |         await this.Page.locator(this.FirstName).fill('mahi');
  94  |         await this.Page.locator(this.updateaccount).click();
  95  |         await expect(this.Page.getByText('mahi', { exact: true })).toBeVisible();
  96  | 
  97  |     console.log(`Customer is updated`);
  98  | 
  99  |     }
  100 | }
  101 | 
```