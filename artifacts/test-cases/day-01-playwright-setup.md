
# Day 1 — Playwright Setup and First Test

## Project
WordPress E2E Practice

## Objective
Verify the existing Playwright setup and create and execute a basic end-to-end test against the local WordPress homepage.

## Application Under Test
- **Homepage URL:** `http://e2e-test.local/`
- **WordPress admin URL:** `http://e2e-test.local/wp-admin/`
- **Test file:** `tests/homepage.spec.ts`

## Test Case

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| TC-D01-01 | Open the WordPress homepage using Playwright | The homepage loads successfully |
| TC-D01-02 | Verify the homepage title | The page has a non-empty title |
| TC-D01-03 | Execute the Playwright test suite | The test runs and produces a test result |

## Automation Code

```typescript
import { test, expect } from '@playwright/test';

test('WordPress homepage loads successfully', async ({ page }) => {
  await page.goto('http://e2e-test.local/');

  await expect(page).toHaveTitle(/.+/);
});
```

## Execution Command

```bash
npx playwright test
```

## Execution Record

- **Status:** Passed
- **Application:** Local WordPress
- **Automation framework:** Playwright Test
- **Test file:** `tests/homepage.spec.ts`
- **Assertion:** The homepage title is non-empty
- **Report:** Playwright HTML report opened successfully

## Key Learnings

- Reviewed the existing Playwright project structure and dependencies.
- Learned how a Playwright test uses `test` and `expect`.
- Used `page.goto()` to navigate to the WordPress homepage.
- Used `toHaveTitle()` to verify the page title.
- Executed the test suite from the terminal.
- Opened the HTML report to review the test result.

## Evidence

- **Execution result:** Passed, as confirmed during the lesson.
- **HTML report:** Generated and opened during the exercise.
- **Screenshot:** Not recorded in this artifact.

## Notes

This test checks that the homepage has a non-empty title. It does not independently verify every homepage component or the WordPress admin dashboard.
