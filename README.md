# Playwright Sauce Demo Automation

End-to-end UI automation framework for the Sauce Demo application using Playwright and TypeScript.

## Project Overview

This project demonstrates modern UI test automation practices including:

- Page Object Model (POM)
- Authentication testing
- Negative testing
- Authenticated session reuse using `storageState`
- Inventory and cart workflow automation
- GitHub Actions CI integration

Application under test:

https://www.saucedemo.com/

---

## Tech Stack

- TypeScript
- Playwright
- Node.js
- GitHub Actions

---

## Current Test Coverage

### Authentication Module

- Valid login
- Locked user login
- Invalid username
- Invalid password
- Empty username
- Empty password
- Empty credentials

### Inventory Module

- Inventory page validation
- Authenticated inventory access using `storageState`

---

## Project Structure

```text
project-root/
├── pages/
│   └── LoginPage.ts
│
├── tests/
│   ├── authentication.spec.ts
│   ├── inventory.spec.ts
│   └── auth.setup.ts
│
├── playwright/
│   └── .auth/
│
├── playwright.config.ts
└── README.md
```

## Installation

### Prerequisites

Make sure the following tools are installed before running the project.

---

### Node.js

Verify installation:

```bash
node -v
```

If Node.js is not installed:

#### macOS (Homebrew)

```bash
brew install node
```

#### Windows (Winget)

```bash
winget install OpenJS.NodeJS
```

Alternative download:
https://nodejs.org/

---

### Git

Verify installation:

```bash
git --version
```

If Git is not installed:

#### macOS (Homebrew)

```bash
brew install git
```

#### Windows (Winget)

```bash
winget install Git.Git
```

Alternative download:
https://git-scm.com/

---

### Visual Studio Code (Optional)

#### macOS (Homebrew)

```bash
brew install --cask visual-studio-code
```

#### Windows (Winget)

```bash
winget install Microsoft.VisualStudioCode
```

Alternative download:
https://code.visualstudio.com/

---

## Clone Repository

```bash
git clone <repository-url>
```

---

## Navigate to Project Directory

```bash
cd playwright-saucedemo-automation
```

---

## Install Dependencies

```bash
npm install
```

---

## Install Playwright Browsers

```bash
npx playwright install
```

---

## Run Tests

### Run all tests

```bash
npx playwright test
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### Run tests in UI mode

```bash
npx playwright test --ui
```

### Run a specific test file

```bash
npx playwright test tests/authentication.spec.ts
```

---

## View HTML Report

```bash
npx playwright show-report
```

---

## CI/CD

This project uses GitHub Actions for automated test execution.

---

## Future Improvements

* Expanded inventory coverage
* Cart workflow automation
* Checkout flow automation
* Cross-browser execution
* Enhanced reporting
