import { test, expect } from '@playwright/test';

test('Test A - store data in local storage', async ({ page }) => {
  await page.goto('/');

  await page.evaluate(() => {
    localStorage.setItem('test-user', 'Palak');
  });

  const value = await page.evaluate(() => {
    return localStorage.getItem('test-user');
  });

  console.log('Test A value:', value);

  expect(value).toBe('Palak');
});

test('Test B - check local storage', async ({ page }) => {
  await page.goto('/');

  const value = await page.evaluate(() => {
    return localStorage.getItem('test-user');
  });

  console.log('Test B value:', value);

  expect(value).toBeNull();
});