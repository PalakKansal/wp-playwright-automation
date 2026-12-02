import { test, expect } from './fixtures';

test('authenticated user can access WordPress dashboard', async ({ adminPage }) => {
  await expect(
    adminPage.getByRole('heading', { name: 'Dashboard', exact: true })
  ).toBeVisible();
});