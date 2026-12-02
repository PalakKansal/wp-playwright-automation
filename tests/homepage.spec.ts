import { test, expect } from '@playwright/test';

test('WordPress homepage loads successfully', async ({ page }) => {
  await page.goto('http://e2e-test.local/');

  await expect(page).toHaveTitle(/.+/);
});


test('WordPress login form displays its fields', async ({ page }) => {
  await page.goto('http://e2e-test.local/wp-login.php');

  await expect(page.getByLabel('Username or Email Address')).toBeVisible();

  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();

  await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
});


test('WordPress login form is ready for use', async ({ page }) => {
  await page.goto('http://e2e-test.local/wp-login.php');

  const usernameField = page.getByLabel('Username or Email Address');
  const passwordField = page.getByRole('textbox', { name: 'Password' });
  const loginButton = page.getByRole('button', { name: 'Log In' });

  await expect(usernameField).toBeVisible();
  await expect(usernameField).toBeEnabled();

  await expect(passwordField).toBeVisible();
  await expect(passwordField).toBeEnabled();

  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeEnabled();
});


test('WordPress login form supports user input', async ({ page }) => {
  await page.goto('http://e2e-test.local/wp-login.php');

  const usernameField = page.getByLabel('Username or Email Address');
  const passwordField = page.getByRole('textbox', { name: 'Password' });
  const loginButton = page.getByRole('button', { name: 'Log In' });

  await expect(usernameField).toBeVisible();
  await expect(usernameField).toBeEnabled();

  await usernameField.fill('test-user');
  await expect(usernameField).toHaveValue('test-user');

  await expect(passwordField).toBeVisible();
  await expect(passwordField).toBeEnabled();

  await passwordField.fill('test-password');
  await expect(passwordField).toHaveValue('test-password');

  await expect(loginButton).toBeEnabled();
});
