# Day 5 — Record a Flow with Playwright Codegen

## Objective
Explore Playwright Codegen to record browser interactions and generate an initial Playwright test automatically.

## Practice Environment
- **Application:** Local WordPress website with WooCommerce
- **Base URL:** `http://e2e-test.local/`
- **Shop URL:** `http://e2e-test.local/shop/`
- **Tool:** Playwright Codegen

## Hands-on Exercise
1. Started Codegen using `npx playwright codegen http://e2e-test.local/`.
2. Opened the Shop page through the website's navigation.
3. Selected the Basic Black T-Shirt and navigated back to the Shop page.
4. Opened the Classic Coffee Mug and returned to the Shop page.
5. Reviewed and saved the generated TypeScript test code.

## Observations
- Codegen generated Playwright commands based on browser interactions.
- It generated locators using methods such as `getByRole()` and `getByText()`.
- It recorded navigation using `page.goto()` when I navigated back to the Shop page.
- The generated test performed clicks but did not verify that the correct product page had opened.
- The generated test name was generic, and some locators may need improvement.

## Key Learnings
- Codegen provides a starting point for automating browser workflows.
- Generated code still needs review to ensure locators are reliable and the test validates the intended behavior.
- Browser interactions alone do not guarantee that a test verifies the expected outcome.

## Output
Saved the generated recording in `tests/woocommerce-codegen.spec.ts`.

## Next Step
Refactor the generated test by improving its name and locators, adding meaningful assertions, and removing unnecessary navigation where appropriate.
