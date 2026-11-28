# Playwright JavaScript UI Automation

A lightweight Playwright Test framework with page objects and custom fixtures. Its sample UI tests exercise two public demo applications:

- [SauceDemo](https://www.saucedemo.com/): login, inventory, cart, and checkout.
- [UI Testing Playground](https://uitestingplayground.com/): common locator, interaction, and synchronization scenarios.

The demo credentials and checkout details are public sample data, not production credentials.

## Get started

Requires Node.js 20 or newer.

```powershell
npm ci
npx playwright install chromium firefox
npm test
```

Run one browser project or the default-browser suites:

```powershell
npm run test:saucedemo
npm run test:playground
npm run test:ui
```

Override the demo URLs when needed:

```powershell
$env:SAUCEDEMO_BASE_URL = 'https://www.saucedemo.com'
$env:UI_PLAYGROUND_BASE_URL = 'https://uitestingplayground.com'
npm test
```

The same environment variables can be configured as GitHub Actions repository variables. Defaults point to the public demo sites.

## Framework layout

```text
config/                 Demo URL configuration
fixtures/               Playwright fixtures and page object setup
pages/                  Shared and application-specific page objects
test-data/              Public demo user and checkout data
tests/                  SauceDemo and UI Testing Playground specs
.github/workflows/      Chromium and Firefox CI matrix
playwright.config.js    Projects, reporters, and failure artifacts
```

Tests use Playwright's auto-waiting and web-first assertions; page objects encapsulate locators and user actions. No fixed sleeps are used. Traces, screenshots, and videos are retained on failure, and the HTML report is written to `playwright-report/`.

The sample suites cover 10 SauceDemo scenarios and 10 UI Testing Playground scenarios. Tests depend on the public demos being available and report their failures rather than silently substituting mocked application behavior.
