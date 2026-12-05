# Playwright TypeScript Automation Framework

A layered test automation framework built in 5 levels with Playwright and TypeScript.
App under test: [SauceDemo](https://www.saucedemo.com)

## Levels

| Level | Focus | Status |
|---|---|---|
| 1 | E-commerce E2E core (POM, fixtures, data-driven) | Done |
| 2 | API + UI hybrid | Planned |
| 3 | AI-powered automation | Planned |
| 4 | CI/CD and cross-browser pipeline | Planned |
| 5 | Risk-based and self-healing tests | Planned |

## Level 1 coverage

18 tests across login, cart, sorting, checkout and data-driven scenarios:

- Login: valid, locked-out, multiple user types, invalid credentials
- Cart: add and remove items, badge count
- Sorting: price low to high and high to low
- Checkout: full purchase flow
- Data-driven: one test generated per product and per login case
![Playwright HTML report](docs/report.png)

## Tech

Playwright, TypeScript, Page Object Model, custom fixtures, JSON test data, HTML reporting.

## Project structure

```
src/
  pages/       Page objects (Login, Inventory, Cart, Checkout)
  fixtures/    Custom fixtures (page injection, login setup)
  data/        Test data (users, products)
tests/
  level1-e2e/  Level 1 specs
  level2-api/  Level 2 specs (in progress)
docs/          Supporting notes
```

## Setup

```bash
npm install
npx playwright install
```

## Running tests

```bash
# all Level 1 tests
npx playwright test --project=level1-e2e

# smoke only (quote the tag on PowerShell)
npx playwright test --project=level1-e2e --grep "@smoke"

# headed / UI mode
npx playwright test --project=level1-e2e --headed
npx playwright test --ui

# open the HTML report
npx playwright show-report
```

## Tags

- `@smoke`: critical paths (login, checkout)
- `@regression`: full coverage

## Design notes

- Page objects hold locators and actions. Specs hold intent and assertions only.
- Fixtures inject page objects and handle login setup, replacing repeated setup code.
- Data-driven tests generate one test per data row, so failures are isolated and clearly named in the report.
- Stable `data-test` selectors are used wherever the app provides them.
- Browser channel is set to Edge in the config for locked-down corporate machines.