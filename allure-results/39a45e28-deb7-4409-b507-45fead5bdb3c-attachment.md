# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC003.spec.ts >> branch_module
- Location: tests\TC003.spec.ts:7:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//a[normalize-space()=\'Branches\']')

```

# Page snapshot

```yaml
- generic [active] [ref=f4e1]: "Error: Duplicate entry '75695' for key 'PRIMARY'"
```

# Test source

```ts
  1  | import { Baseclass } from "../utils/Baseclass";
  2  | 
  3  | export class Branch extends Baseclass{
  4  |     static button_branches = "//a[normalize-space()='Branches']";
  5  |     static add_branches = "//a[normalize-space()='Add Branches']";
  6  | 
  7  |     static branchID = "//input[@name='BranchID']";
  8  |     static BranchName = "//input[@name='BranchName']";
  9  |     static BranchAddress = "//input[@name='BranchAddress']";
  10 |     static BranchCity = "//input[@name='BranchCity']";
  11 |     static BranchState = "//input[@name='BranchState']";
  12 |     static BranchZipCode = "//input[@name='BranchZipCode']";
  13 |     static BranchPhone = "//input[@name='BranchPhone']";
  14 |     static add = "//input[@type='submit'][@value='Add Branch']";
  15 |     static View_Branches = "//a[normalize-space()='View Branches']";
  16 |     static Delete_Branches = "//a[normalize-space()='Delete Branches']";
  17 |     static delete_Branch = "//a[contains(@href, 'del_branch.php?bid=')]";
  18 |     static update_branches = "//a[normalize-space()='Update Branches']";
  19 |     static update_button = "//a[contains(@href, 'updt_branch.php?bid=')]";
  20 |     static update = "//input[@type='submit'][@value='Update']";
  21 | 
  22 | 
  23 | 
  24 | static async add_branch(){
  25 |     await this.Page.locator(this.button_branches).click();
  26 |     await this.Page.locator(this.add_branches).click();
  27 |     await this.Page.locator(this.branchID).fill('75695');
  28 |     await this.Page.locator(this.BranchName).fill('statebank');
  29 |     await this.Page.locator(this.BranchAddress).fill('Eluru');
  30 |     await this.Page.locator(this.BranchCity).fill('Bhimavaram');
  31 |     await this.Page.locator(this.BranchState).fill('andhra pradhesh');
  32 |     await this.Page.locator(this.BranchZipCode).fill('534202');
  33 |     await this.Page.locator(this.BranchPhone).fill('9988765676');
  34 |     await this.Page.locator(this.add).click();
  35 | 
  36 |     console.log("branch is added successfully");
  37 | }
  38 |    static async view_branches(){
> 39 |     await this.Page.locator(this.button_branches).click();
     |                                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  40 |     await this.Page.locator(this.View_Branches).click();
  41 |     
  42 |    console.log("view of all branches");
  43 | 
  44 |    }
  45 |    static async delete_branches(){
  46 |    await this.Page.locator(this.button_branches).click();
  47 |     await this.Page.locator(this.Delete_Branches).click();
  48 | 
  49 | 
  50 |    const branchIdsToDelete = ['75694', '75696'];
  51 | 
  52 | for (const branchId of branchIdsToDelete) {
  53 |     const branchRow = this.Page.getByRole('row').filter({ hasText: branchId });
  54 | 
  55 |     this.Page.once('dialog', dialog => dialog.accept());
  56 |     await branchRow.locator(this.delete_Branch).click();
  57 | }
  58 | 
  59 |   /*  const branchRow = this.Page.getByRole('row').filter({ hasText: 'Eluru' });
  60 |     this.Page.once('dialog', dialog => dialog.accept());
  61 |     await branchRow.locator(this.deleteBranch).click();*/
  62 | 
  63 |     console.log("branch is deleted successfully");
  64 | 
  65 |    }
  66 |    static async Update_Employee(){
  67 |     await this.Page.locator(this.button_branches).click();
  68 |     await this.Page.locator(this.update_branches).click();
  69 |     const branchRow = this.Page.getByRole('row').filter({ hasText: 'icic' });
  70 |     this.Page.once('dialog', dialog => dialog.accept());
  71 |     await branchRow.locator(this.update_button).click();
  72 |     await this.Page.locator(this.BranchName).fill('canada');
  73 |     await this.Page.locator(this.update).click();
  74 |     console.log("branch name is updated successfully");
  75 | 
  76 | 
  77 |    }
  78 | }
  79 | 
```