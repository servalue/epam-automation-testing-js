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
| ![Cucumber](https://img.shields.io/badge/Cucumber-23D96C?logo=cucumber&logoColor=white) | Runs UI scenarios written in Gherkin and connects them to JavaScript step definitions. |
| ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white) | Checks code style and quality. |
| ![Mocha](https://img.shields.io/badge/Mocha-8D6748?logo=mocha&logoColor=white) | Test framework used for unit tests. |
| ![Chai](https://img.shields.io/badge/Chai-A30701?logo=chai&logoColor=white) | Provides assertions for unit tests. |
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

Unit tests use **Mocha** and **Chai**. **Mochawesome** generates test reports, and **c8** measures coverage.

```bash
npm ci                 # Install dependencies
npm test               # Run tests and generate reports
npm run coverage       # Run tests and check coverage
```

- **Test reports:** created in `mochawesome-report/`. Open `mochawesome-report/test-results.html` in a browser. A JSON report is also available in the same folder.
- **Coverage report:** created in `coverage/`. Open `coverage/index.html` in a browser.

## UI tests

UI tests use **WebdriverIO** with **Cucumber**. Scenarios are written in Gherkin and run in the following browsers:

- **Chrome**
- **Firefox**

The feature files cover the home page, navigation menu, and site search. WebdriverIO is configured to discover `*.feature` files under `test/features/` and load step definitions from `test/steps/`.

```bash
npm run test:ui                                                   # Run all UI features
npm run test:ui -- --spec test/features/home.feature              # Run one feature
npm run test:ui:report                                            # Run UI features and generate an Allure report
```

### UI test architecture: Cucumber and Page Object Model

The UI suite combines **Gherkin feature files**, **Cucumber step definitions**,
and the **Page Object Model (POM)**. Feature files describe behavior in
readable scenarios. Step definitions connect those steps to page objects;
page objects encapsulate selectors and browser interactions.

```text
test/
├── features/              # Gherkin scenarios
│   ├── home.feature
│   ├── menu.feature
│   └── search.feature
├── pages/                 # Page objects: selectors and reusable actions
│   ├── home.page.js
│   ├── menu.page.js
│   └── search.page.js
└── steps/                 # Cucumber step definitions
    ├── home.steps.js
    ├── menu.steps.js
    └── search.steps.js
```

Each page object is a class exported as a singleton. Element selectors are
defined in getters, and methods encapsulate actions such as opening a page,
expanding the menu, or submitting a search. `MenuPage` and `SearchPage` reuse
`HomePage.open()` to navigate to the site.

For example, a search feature describes the user action:

```gherkin
Scenario Outline: Search using a manually entered keyword
  When I open the search panel
  And I enter "<keyword>" into the search field
  And I submit the search
```

The matching step definition delegates the interaction to `SearchPage`:

```js
When('I enter {string} into the search field', async function (searchValue) {
  await searchPage.enterSearchValue(searchValue);
});
```

When adding UI coverage, add scenarios to `test/features/`, implement their
steps under `test/steps/`, and keep selectors and reusable browser actions in
the relevant page object under `test/pages/`.

To generate or open the Allure report separately:

```bash
npm run allure:generate
npm run allure:open
```
