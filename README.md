# Bitsgap Test Task - Playwright Automation

Automation of testing of Bitsgap trading functionality using Playwright and TypeScript.

## Install and run

### Install Node

Install Node.js v20. It is recommended to use nvm for automatic version switching.

```bash
 nvm install
 nvm use
```

### Install project dependencies

```bash
npm install
```

### Install playwright

```bash
npm run playwright:install
```

### Set up .env

* Create a file .env in the root of the project based on the provided *[.env.example](.env.example)*.
* Fill the environment variables for authorization and the URLs for the website and application  

  ```env
  APP_URL=https://bitsgap.com
  USER_EMAIL=your_email@example.com
  USER_PASSWORD=your_password_here
  ```

### Run tests

* `npm run test` - Run all tests in Headless mode.
* `npm run test:ui` - Run the Playwright UI to interactively view the tests.
* `npm run test:debug` - Running in debugging mode.
* `npm run test:headed`  - Run all tests in Headed mode.
* `npm run report` - Show the report

## Technical details

### Login Flow

Login Flow is chosed instead of Storage State because it is simple and always uses real login. This way, tests do not depend on old sessions or extra files. It is more reliable and easier for a test task.

### Project structure

* components/
  * BotStartModal.ts -  The bot's modal window.
  * HeaderComponent.ts - Header component.
  * UserMenuComponent.ts -  User Menu.
* fixtures/
  * Auth.ts - fixture for automatic authorization.
* helpers/
  * trading-helpers.ts - Generating random values.
  * websoket-helpers.ts - Interception of WebSocket messages.
* pages/
  * BasePage.ts - The base class for all pages.
  * PageManager.ts - The central class that initializes and manages all Page Objects.
  * TradingPage.ts - Classes for the trading page.
* tests/ - Files with test cases.
* playwright.config.ts - The main configuration file of Playwright.

### Anti-flaky measures

#### Reliable locators

* Using the 'data-test-id' attributes
* Avoiding fragile CSS selectors
* Combining element search strategies

#### Expectations

* `waitForLoadState('domcontentloaded')` for loading DOM
* Explicit expectations of the visibility of the elements
* Timeouts for WebSocket messages

#### Retry strategy

* Automatic repeats when falling
* Trace and video files
