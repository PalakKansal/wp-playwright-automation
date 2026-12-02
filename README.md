# WordPress UI & API Automation Testing

A hands-on QA automation project using **Playwright, TypeScript, and WordPress**. This project covers browser automation, reusable fixtures, API testing, network mocking, error handling, and API-to-UI integration.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- WordPress
- WordPress REST API
- Git and GitHub

## Test Coverage

| Area | What I've Practised |
|---|---|
| Browser automation | Navigation, locators, and assertions |
| Test organisation | Fixtures and reusable test setup |
| Test isolation | Browser contexts and independent test execution |
| Authentication | WordPress login and storage state |
| API mocking | Intercepting requests with `page.route()` |
| Error handling | HTTP 500, empty responses, and delayed responses |
| API testing | GET, POST, PUT, and DELETE requests |
| API-to-UI integration | Creating WordPress posts through the API and verifying them in the browser |
| Test documentation | Writing structured test cases |

## Project Structure

```text
wp-playwright-automation/
├── artifacts/
│   └── test-cases/
├── tests/
├── playwright/
│   └── .auth/          # Local only; not committed
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js and npm
- A local WordPress installation
- WordPress admin credentials
- WordPress REST API access

### 1. Clone the repository

```bash
git clone https://github.com/PalakKansal/wp-playwright-automation.git
cd wp-playwright-automation
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Configure environment variables

Copy `.env.example` to `.env` and enter your local WordPress credentials and API details.

Never commit your actual `.env` file or authentication state.

### 5. Run tests

```bash
# Chromium tests
npm test

# All configured projects
npm run test:all

# Run Chromium tests with the browser visible
npm run test:headed

# Open the HTML report
npm run test:report
```

## Learning Progress

This repository documents my practical learning journey in QA automation, with a focus on writing maintainable tests and understanding how UI and API testing work together.

**Current focus:** Improving reusable authentication and API test setup, followed by Postman and web application security testing.

## Notes

- Tests require a configured local WordPress environment.
- Not every experimental test is part of the verified passing suite.
- Cross-browser execution and CI integration are ongoing improvements.

## Author

Palak Kansal

[GitHub Profile](https://github.com/PalakKansal)
