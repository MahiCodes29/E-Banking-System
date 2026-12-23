## E-Banking Playwright Automation
Developed a Playwright automation framework using TypeScript and the Page Object Model to test admin, employee, and customer workflows in a banking application.
## Tech Stack
- TypeScript
- Playwright Test
- Page Object Model (POM)
- Chromium
- Allure Reporting
- Git
- GitHub
## Automated Workflows


```text
                    E-BANKING APPLICATION
                            |
          +-----------------+-----------------+
          |                 |                 |
        ADMIN             EMPLOYEE          CUSTOMER
          |                 |                 |
        Login              Login             Login
          |                 |                 |
   Employee Management  Customer Management  Personal Details
          |                 |                Management
   Branch Management    Bank Management        |
          |                 |                 |
        Logout             Logout             Logout
```


  ## Project Structure

```text
Project_Banking
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── pages/
│   ├── Admin_BranchesModule.ts
│   ├── Admin_EmployeeModule.ts
│   ├── Admin_login.ts
│   ├── Admin_logout.ts
│   ├── Customer_cheque.ts
│   ├── Customer_Login.ts
│   ├── Customer_PersonalModule.ts
│   ├── Employee_banksModule.ts
│   ├── Employee_CustomerModule.ts
│   ├── Employee_Login.ts
│   ├── Employee_logout.ts
│   └── Verifypage.ts
│
├── tests/
│   ├── TC001.spec.ts
│   ├── TC002.spec.ts
│   ├── TC003.spec.ts
│   ├── TC004.spec.ts
│   ├── TC005.spec.ts
│   ├── TC006.spec.ts
│   ├── TC007.spec.ts
│   ├── TC008.spec.ts
│   └── TC009.spec.ts
│
├── utils/
│   ├── Baseclass.ts
│   └── Commonfun.ts
│
├── package.json
├── playwright.config.ts
└── README.md
``
