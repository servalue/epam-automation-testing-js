# EPAM Automation Testing

## About the Project

This is an educational JavaScript test automation project developed as part of the **EPAM Automation Testing course**.

The main goal is to develop practical skills in automated testing, test framework architecture, test design, code quality, test reporting, and code coverage using modern JavaScript tools, industry standards, and best practices.

## Technologies

| Technology | Description |
| --- | --- |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) | Programming language used for the source code and tests. |
| ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white) | JavaScript runtime for running project tools and tests. |
| ![WebdriverIO](https://img.shields.io/badge/WebdriverIO-EA5906?logo=webdriverio&logoColor=white) | Automates browser interactions and runs UI tests. |
| ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white) | Checks code style and quality. |
| ![Mocha](https://img.shields.io/badge/Mocha-8D6748?logo=mocha&logoColor=white) | Test framework used for unit and UI tests. |
| ![Chai](https://img.shields.io/badge/Chai-A30701?logo=chai&logoColor=white) | Provides assertions for tests. |
| ![Mochawesome](https://img.shields.io/badge/Mochawesome-blue) | Generates test reports. |
| ![Allure](https://img.shields.io/badge/Allure-FF6A00?logo=allure&logoColor=white) | Collects UI test results and generates interactive reports. |
| ![c8](https://img.shields.io/badge/c8-green) | Measures code coverage. |

## Linting

The project uses **ESLint** to check JavaScript code for style and quality issues.

```bash
npm run lint           # Check code style and quality
npm run lint -- --fix  # Automatically fix supported issues
```

Review and fix any remaining issues manually.

## Unit tests

![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)

Tests use **Mocha** and **Chai**. **Mochawesome** generates test reports, and **c8** measures coverage.

```bash
npm ci                 # Install dependencies
npm test               # Run tests and generate reports
npm run coverage       # Run tests and check coverage
```

- **Test reports:** created in `mochawesome-report/`. Open `mochawesome-report/test-results.html` in a browser. A JSON report is also available in the same folder.
- **Coverage report:** created in `coverage/`. Open `coverage/index.html` in a browser.

## UI tests

UI tests use **WebdriverIO** with the Mocha framework and run in the following browsers:

- **Chrome**
- **Firefox**

The suite currently contains 9 tests:

- **Home page** (`home.test.js`) — 3 tests.
- **Navigation menu** (`menu.test.js`) — 3 tests.
- **Site search** (`search.test.js`) — 3 tests.

```bash
npm run test:ui                                        # Run all UI tests
npm run test:ui -- --spec test/ui/home.test.js         # Run one UI test file
npm run test:ui:report                                 # Run UI tests and generate an Allure report
```

### UI test architecture: Page Object Model

The UI tests follow the **Page Object Model (POM)**. Test scenarios describe
user behavior and contain assertions, while page objects keep page-specific
selectors and browser interactions out of the test files.

```text
test/
├── pages/                 # Page objects: selectors and reusable actions
│   ├── home.page.js
│   ├── menu.page.js
│   └── search.page.js
└── ui/                    # Mocha UI scenarios and assertions
    ├── home.test.js
    ├── menu.test.js
    └── search.test.js
```

Each page object is a class exported as a singleton. Element selectors are
defined in getters, and methods encapsulate actions such as opening a page,
expanding the menu, or submitting a search. `MenuPage` and `SearchPage` reuse
`HomePage.open()` to navigate to the site before their scenarios begin.

For example, the search test imports `searchPage` and uses its methods and
getters rather than locating and interacting with elements directly:

```js
await searchPage.open();
await searchPage.openSearch();
await searchPage.enterSearchValue('Automation');
await searchPage.submitSearch();

await expect(browser).toHaveUrl('https://www.epam.com/search?q=Automation');
```

When adding UI coverage, put reusable selectors and interactions in the
appropriate page object under `test/pages/`, and keep scenario flow and
assertions in a spec under `test/ui/`.

To generate or open the Allure report separately:

```bash
npm run allure:generate
npm run allure:open
```
