import { test, expect } from './login-fixtures';

test('logged-in user can access WordPress dashboard', async ({ loggedInPage }) => {
  await expect(
    loggedInPage.getByRole('heading', {
      name: 'Dashboard',
      exact: true,
    })
  ).toBeVisible();
}); 

test('logged-in user can access WordPress plugins page', async ({ loggedInPage }) => {
  await loggedInPage.goto('/wp-admin/plugins.php');

  await expect(
    loggedInPage.getByRole('heading', {
      name: 'Plugins',
      exact: true,
    })
  ).toBeVisible();
});