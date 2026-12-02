# Day 4 — Web-First Assertions

## Project
WordPress E2E Practice

## Objective
Verify that the WordPress login form fields and login button are visible and enabled using Playwright web-first assertions.

## Application URL
`http://e2e-test.local/wp-login.php`

## Test Cases

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| TC-D04-01 | Verify username field visibility | Username or Email Address field is visible |
| TC-D04-02 | Verify username field is enabled | Username field accepts input |
| TC-D04-03 | Verify password field visibility | Password field is visible |
| TC-D04-04 | Verify password field is enabled | Password field accepts input |
| TC-D04-05 | Verify Log In button visibility | Log In button is visible |
| TC-D04-06 | Verify Log In button is enabled | Log In button is enabled |

## Automation Approach
- Use role-based and label-based locators.
- Use `toBeVisible()` to verify visibility.
- Use `toBeEnabled()` to verify enabled state.
- Allow Playwright to retry web-first assertions until they pass or time out.

## Execution Record

- **Status:** Pending execution confirmation
- **Browser:** Playwright default browser
- **Execution command:** `npx playwright test`
- **Actual result:** To be recorded after execution
- **Defects:** To be recorded if any test fails

## Learning
Web-first assertions automatically retry conditions, making tests more reliable than fixed-duration waits such as `waitForTimeout()`.
