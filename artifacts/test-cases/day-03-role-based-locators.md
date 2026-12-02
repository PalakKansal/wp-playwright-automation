# Day 3 — Role-Based Locators

## Project
WordPress E2E Practice

## Objective
Use accessible labels and ARIA roles to locate and verify the WordPress login form elements.

## Application Under Test
- **URL:** `http://e2e-test.local/wp-login.php`
- **Test file:** `tests/homepage.spec.ts`

## Test Scenarios

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| TC-D03-01 | Verify the username or email field | The field is visible |
| TC-D03-02 | Verify the password field | The password textbox is visible |
| TC-D03-03 | Verify the Log In button | The button is visible |
| TC-D03-04 | Handle an ambiguous password locator | The locator uniquely identifies the password textbox |

## Locators Used

Username field:

```typescript
page.getByLabel('Username or Email Address')
```

Password textbox:

```typescript
page.getByRole('textbox', { name: 'Password' })
```

Log In button:

```typescript
page.getByRole('button', { name: 'Log In' })
```

## Issue Encountered

The original locator:

```typescript
page.getByLabel('Password')
```

matched two elements on the WordPress login page:
- The password input field.
- The Show password button, which also has the accessible name "Password" in the locator results.

Playwright reported a strict mode violation because the assertion expected a unique match.

## Resolution

Replaced the ambiguous locator with:

```typescript
page.getByRole('textbox', { name: 'Password' })
```

This specifically targets the password textbox.

## Execution Record

- **Status:** Test initially failed due to an ambiguous locator; a more specific locator was applied.
- **Final verification:** The user confirmed the tests passed after the locator was updated.
- **Execution command:** `npx playwright test`

## Key Learnings

- Role-based locators identify elements using their accessible role and name.
- Label-based locators are useful for form controls.
- A locator should uniquely identify the intended element when used in a strict assertion.
- Error messages can help identify matching elements and choose a more precise locator.

## Evidence

- Initial failure: Strict mode violation for `getByLabel('Password')`.
- Resolution: Used `getByRole('textbox', { name: 'Password' })`.
- Final result: Tests passed after the fix.

## Notes

These tests verify the login form's elements. They do not attempt to log in or modify WordPress data.
