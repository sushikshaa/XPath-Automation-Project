# ShopEase – XPath Automation Project

## Project Overview

This project is a web automation testing project developed using **Playwright** and **JavaScript**. It automates the Login and Registration modules of a sample e-commerce application called ShopEase.

The project uses **XPath locators** to identify web elements and follows the **Page Object Model (POM)** design pattern to keep test code organized and reusable.

## Technologies Used

- JavaScript
- Playwright
- Node.js
- XPath
- Page Object Model (POM)
- HTML and CSS

## Project Structure

```text
XPath-Automation-Project/
│
├── pages/
│   ├── login.po.js
│   └── registration.po.js
│
├── tests/
│   ├── login.spec.js
│   └── registration.spec.js
│
├── index.html
├── playwright.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Test Coverage

### Login Module

- Login with valid credentials
- Login with an invalid email
- Login with an incorrect password
- Login with an empty email field
- Login with an empty password field
- Login with both fields empty

### Registration Module

- Register with valid details
- Register with an empty email field
- Register with an empty password field
- Register with mismatched passwords
- Register using an already registered email

## Page Object Model (POM)

This project follows the Page Object Model design pattern.

- **pages/** contains page classes, XPath locators, and reusable methods.
- **tests/** contains the test scenarios and test execution logic.

This separation improves code reusability, readability, and maintainability.

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/sushikshaa/XPath-Automation-Project.git
```

2. Navigate to the project folder:

```bash
cd XPath-Automation-Project
```

3. Install dependencies:

```bash
npm install
```

4. Install the Chromium browser:

```bash
npx playwright install chromium
```

## Running Tests

Run all test cases:

```bash
npx playwright test
```

Run tests in headed mode (visible browser):

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.js
```

## View HTML Test Report

After test execution, run:

```bash
npx playwright show-report
```

## Author

**Sushiksha Prasai**

GitHub: https://github.com/sushikshaa