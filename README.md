# Playwright TypeScript Automation Framework

A layered test automation framework built in 5 levels with Playwright and TypeScript.

Apps under test: [SauceDemo](https://www.saucedemo.com) (UI) and [Automation Exercise](https://automationexercise.com) (API + hybrid).

## Levels

| Level | Focus | Status |
|---|---|---|
| 1 | E-commerce E2E core (POM, fixtures, data-driven) | Done |
| 2 | API + UI hybrid | Done |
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

## Level 2 coverage

15 tests across API, schema validation and hybrid flows:

- API client layer (`src/api/`) wraps endpoints so specs never contain raw URLs
- Schema validation with zod on product responses
- Negative cases: missing parameters, unsupported methods, duplicate and deleted users
- Hybrid fixture: user created via API, verified through the UI, removed via API in teardown

![Level 2 report](docs/report-level2.png)

## Tech

Playwright, TypeScript, Page Object Model, custom fixtures, API client layer, zod schema validation, JSON test data, HTML reporting.

## Project structure

```
src/
  api/         API clients (BaseApi, UserApi, ProductApi)
  pages/       Page objects
  fixtures/    base (UI), api, hybrid
  schemas/     zod response schemas
  utils/       Test data factories
  data/        Static test data
tests/
  level1-e2e/      SauceDemo UI tests
  level2-api/      Automation Exercise API tests
  level2-hybrid/   API setup + UI verification
docs/          Screenshots and notes
```

## Setup

```bash
npm install
npx playwright install
```

## Running tests

```bash
# everything (33 tests)
npx playwright test

# by level
npx playwright test --project=level1-e2e
npx playwright test --project=level2-api
npx playwright test --project=level2-hybrid

# smoke only (quote the tag on PowerShell)
npx playwright test --project=level1-e2e --grep "@smoke"

# headed / UI mode
npx playwright test