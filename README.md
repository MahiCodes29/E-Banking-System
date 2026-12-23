## E-Banking Playwright Automation
A Playwright automation testing project for e-banking workflows using TypeScript and the Page Object Model (POM).
## Tech Stack
- TypeScript
- Playwright Test
- Page Object Model (POM)
- Chromium
- Allure Reporting
- Git
- GitHub
## Automated Workflows
flowchart TD
    A["E-Banking Application"] --> B["Admin"]
    A --> C["Employee"]
    A --> D["Customer"]

    B --> B1["Login"]
    B1 --> B2["Employee Management"]
    B2 --> B3["Branch Management"]
    B3 --> B4["Logout"]

    C --> C1["Login"]
    C1 --> C2["Customer Management"]
    C2 --> C3["Bank Management"]
    C3 --> C4["Logout"]

    D --> D1["Login"]
    D1 --> D2["Personal Details Management"]
    D2 --> D3["Logout"]

    B4 --> E["End"]
    C4 --> E
    D3 --> E

   Project_Banking
│
├── .github
│   └── workflows
│       └── playwright.yml
│
├── pages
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
├── tests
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
├── utils
│   ├── Baseclass.ts
│   └── Commonfun.ts
│
├── package.json
├── playwright.config.ts
└── README.md
