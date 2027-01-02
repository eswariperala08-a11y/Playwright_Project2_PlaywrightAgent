
# Playwright Agents - SauceDemo

This repository is a Playwright's AI-driven testing workflow against the SauceDemo demo application.

It includes:

- a generated test plan under `specs/`
- Playwright end-to-end tests for the main SauceDemo user journeys
- a guide explaining the Playwright Test Agent workflow

## Overview

The project demonstrates how a Playwright agent-based workflow can help:

- plan a test strategy from product requirements
- generate Playwright test specs from a plan
- validate the user journeys in a real browser
- repair failing locators or assertions when UI behavior changes

The application under test is:

- https://www.saucedemo.com

## Project Structure

```text
.
├── 📁 .github
│   ├── 📁 agents
│   │   ├── 📝 playwright-test-generator.agent.md
│   │   ├── 📝 playwright-test-healer.agent.md
│   │   └── 📝 playwright-test-planner.agent.md
│   └── 📁 workflows
│       ├── ⚙️ copilot-setup-steps.yml
│       └── ⚙️ playwright.yml
├── 📁 Pages
│   ├── 📄 CartPage.ts
│   ├── 📄 CheckoutCompletePage.ts
│   ├── 📄 CheckoutInformationPage.ts
│   ├── 📄 CheckoutOverviewPage.ts
│   ├── 📄 InventoryPage.ts
│   ├── 📄 LoginPage.ts
│   └── 📄 ProductDetailsPage.ts
├── specs/
│   ├── README.md
│   └── sausedemo-test-plan.md
├── 📁 specs
│   ├── 📝 README.md
│   └── 📝 saucedemo-test-plan.md
├── 📁 tests
│   ├── 📁 auth
│   │   ├── 📄 invalid-login.spec.ts
│   │   └── 📄 valid-login.spec.ts
│   ├── 📁 cart
│   │   └── 📄 add-review-and-remove-items.spec.ts
│   ├── 📁 catalog
│   │   └── 📄 browse-and-sort-products.spec.ts
│   └── 📁 checkout
│       ├── 📄 checkout-information-validation.spec.ts
│       └── 📄 complete-order.spec.ts
├── ⚙️ .gitignore
├── 📝 README.md
├── ⚙️ package-lock.json
├── ⚙️ package.json
└── 📄 playwright.config.ts
```

## Prerequisites

- Node.js 18 or later
- npm
- A modern browser environment supported by Playwright

## Setup

Install dependencies:

```bash
npm install
```

Install the Playwright browser binaries:

```bash
npx playwright install
```

## Running Tests

Run the full suite:

```bash
npx playwright test
```

Run a single spec file:

```bash
npx playwright test tests/login-with-valid-credentials.spec.ts
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

## Included Scenarios

The generated tests cover the core SauceDemo flows:

- login with valid and invalid credentials
- customer adds reviews and removes a cart item
- customer browses sorts and inspect a product
- checkout with required information
- complete the purchase order 

