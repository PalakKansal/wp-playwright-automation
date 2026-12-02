import { test, expect, request } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

test('Verify WordPress API authentication', async () => {
  const baseURL = process.env.WC_BASE_URL;
  const username = process.env.WP_USERNAME;
  const appPassword = process.env.WP_APP_PASSWORD;

  expect(baseURL).toBeTruthy();
  expect(username).toBeTruthy();
  expect(appPassword).toBeTruthy();

  const authToken = Buffer.from(
  `${username}:${appPassword}`
).toString('base64');

const apiContext = await request.newContext({
  baseURL,
  extraHTTPHeaders: {
    Authorization: `Basic ${authToken}`,
  },
});

  try {
    const response = await apiContext.get('/wp-json/wp/v2/users/me');

    console.log('HTTP Status:', response.status());

const responseBody = await response.text();
console.log('WordPress API Response:', responseBody);

expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBeTruthy();
    expect(user.name).toBeTruthy();

    console.log('Authenticated WordPress user:', user.name);
  } finally {
    await apiContext.dispose();
  }
});
