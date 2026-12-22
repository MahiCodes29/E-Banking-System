# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC002.spec.ts >> Employee module
- Location: tests\TC002.spec.ts:6:1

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
- heading "logo" [level=1]:
  - link "logo":
    - /url: index.php
    - img "logo"
- list:
  - listitem:  +91 9000027824
  - listitem:
    - link " info@sureshitacademy.com":
      - /url: mailto:info@sureshitacademy.com
- list:
  - listitem:
    - link:
      - /url: https://www.facebook.com/sureshitacademy/
  - listitem:
    - link:
      - /url: "#"
  - listitem:
    - link:
      - /url: "#"
  - listitem:
    - link:
      - /url: "#"
  - link "logo":
    - /url: index.php
    - img "logo"
- navigation:
  - list:
    - listitem:
      - link "Home":
        - /url: admin_home.php
    - listitem:
      - link "Branches":
        - /url: ""
    - listitem:
      - link "Employees":
        - /url: ""
    - listitem:
      - link "Services":
        - /url: ""
    - listitem:
      - link "Account Types":
        - /url: ""
    - listitem:
      - link "Fund Transfer":
        - /url: ""
    - listitem:
      - link "Cheque Book Request":
        - /url: ""
    - listitem:
      - link "Stop Payment":
        - /url: ""
    - listitem:
      - link "Logout":
        - /url: logout.php
- heading "Add New Employee" [level=1]
- heading [level=4]
- heading "Employee Details:" [level=3]
- text: "Branch:"
- heading "Select Branch" [level=3]:
  - combobox "Branch:" [required]:
    - option "Select Branch" [selected]
    - option "SureshIT, 1003"
    - option "SureshIT, 1008"
    - option "Barshi, 1111"
    - option "mahindra, 1234"
    - option "name, 5453"
    - option "Karvenagar Branch, 7891"
    - option "statebank, 12123"
    - option "HDFC, 21212"
    - option "canada, 75695"
    - option "BN.Reddy, 567638"
    - option "statebank, 1212344"
- text: "Employee ID:"
- textbox [required]: "7565"
- text: "First Name:"
- 'textbox "Employee ID: First Name:" [required]'
- text: "Last Name:"
- textbox "Last Name:" [required]
- text: "Email:"
- textbox "Email:" [required]
- text: "Phone:"
- textbox "Phone:"
- text: "Position:"
- textbox "Position:"
- text: "Hire Date:"
- textbox "Hire Date:"
- text: "Password:"
- textbox "Password:" [required]
- button "Add Employee"
- button "Reset"
- list:
  - listitem:
    - link "Home":
      - /url: index.jsp
  - listitem:
    - link "About":
      - /url: "#"
  - listitem:
    - link "Services":
      - /url: services.php
  - listitem:
    - link "Contact Us":
      - /url: contact.php
- paragraph: Vivamus sed porttitor felis. Pellentesque habitant morbi tristique senectus et netus et ctetur adipiscing elit. Cras rutrum iaculis
- text: "-->"
- paragraph:
  - link "� E-Banking. All rights reserved of suresh IT internal use only.":
    - /url: https://sureshitacademy.com/
```

# Test source

```ts
  1  | import { Baseclass } from "../utils/Baseclass";
  2  | import { expect } from "@playwright/test";
  3  | 
  4  | export class EmpModule extends Baseclass{
  5  |     // objects
  6  |   static button_Employees = "//a[normalize-space()='Employees']";
  7  |     static Addemployee = "//a[normalize-space()='Add Employee']";
  8  |     static selectbranch = "//select[@name='BranchID']";
  9  |     static employeeID = "//input[@name='EmployeeID']";
  10 |     static firstname = "//input[@name='FirstName']";
  11 |     static lastname = "//input[@name='LastName']";
  12 |     static email = "//input[@name='Email']";
  13 |     static Phone = "//input[@name='Phone']";
  14 |     static Position = "//input[@name='Position']";
  15 |     static Password = "//input[@name='Password']";
  16 |     static clickaddemployee = "//input[@type='submit'][@value='Add Employee']";
  17 |     static viewemployee = "//a[normalize-space()='View Employees']";
  18 |     static branch = "//input[@name='BranchID']";
  19 |     static view = "//input[@type='submit'][@value='View']";
  20 |     static deleteemployee ="//a[normalize-space()='Delete Employees']";
  21 |     static delete = "//input[@type='submit'][@value='Delete']";
  22 |     static updateemployee = "//a[normalize-space()='Update Employees']";
  23 |     static update = "//input[@type='submit'][@value='Update']";
  24 | 
  25 | 
  26 | 
  27 | // methods
  28 | static async employee() {
  29 |    await this.Page.locator(this.button_Employees).click();
  30 |     console.log("clicked on employee");
  31 |     await this.Page.locator(this.Addemployee).click();
  32 |     await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212');
  33 |     await this.Page.locator(this.employeeID).fill('112233');
  34 |     await this.Page.locator(this.firstname).fill('Mahi');
  35 |     await this.Page.locator(this.lastname).fill('G');
  36 |     await this.Page.locator(this.email).fill('mahiii@gmail.com');
  37 |     await this.Page.locator(this.Phone).fill('9988767765');
  38 |     await this.Page.locator(this.Position).fill('manager');
  39 |     await this.Page.locator(this.Password).fill('admin');
  40 |     await this.Page.locator(this.clickaddemployee).click();
> 41 |     await expect(this.Page.getByText('112233', { exact: true })).toBeVisible();
     |                                                                  ^ Error: expect(locator).toBeVisible() failed
  42 |     console.log("employee is added successfully");
  43 | // view employee
  44 |    /* await this.Page.locator(this.button_Employees).click();
  45 |     await this.Page.locator(this.viewemployee).click();
  46 |     await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212'); 
  47 |     await this.Page.locator(this.view).click();
  48 |  console.log("employee view is  successfully");
  49 | 
  50 | // delete employee
  51 |    await this.Page.locator(this.button_Employees).click();
  52 |     await this.Page.locator(this.deleteemployee).click();
  53 |     await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212'); 
  54 |     await this.Page.locator(this.view).click();
  55 |     
  56 |    const employeeIdsToDelete = ['60993', '60991', '60992'];
  57 | 
  58 | for (const employeeId of employeeIdsToDelete) {
  59 |     const employeeRow = this.Page.getByRole('row').filter({ hasText: employeeId });
  60 | 
  61 |     this.Page.once('dialog', dialog => dialog.accept());
  62 |     await employeeRow.locator(this.delete).click();
  63 | }
  64 | 
  65 |     /*const employeeRow = this.Page.getByRole('row').filter({ hasText: 'anusha' });
  66 |     this.Page.once('dialog', dialog => dialog.accept());
  67 |     await employeeRow.locator(this.delete).click();
  68 | 
  69 |     console.log("employee id deleted successfully");*/
  70 |     // update employee
  71 |   /* await this.Page.locator(this.button_Employees).click();
  72 |     await this.Page.locator(this.updateemployee).click();
  73 |     await this.Page.locator(this.selectbranch).selectOption('HDFC, 21212'); 
  74 |     await this.Page.locator(this.view).click();
  75 |    const employeeRow = this.Page.getByRole('row').filter({ hasText: 'anusha' });
  76 |     await employeeRow.locator(this.update).click();
  77 |     await this.Page.locator(this.firstname).fill('mahi');
  78 | 
  79 |     await this.Page.locator(this.update).click();
  80 |     console.log("employee is updated successfully");*/
  81 | 
  82 | 
  83 | 
  84 | }
  85 | }
  86 | 
```