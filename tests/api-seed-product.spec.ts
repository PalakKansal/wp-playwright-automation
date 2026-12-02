
import { test, expect, request } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

test('Create a WooCommerce product through API', async () => {
  const baseURL = process.env.WC_BASE_URL;
  const consumerKey = process.env.WC_CONSUMER_KEY;
  const consumerSecret = process.env.WC_CONSUMER_SECRET;

  expect(baseURL).toBeTruthy();
  expect(consumerKey).toBeTruthy();
  expect(consumerSecret).toBeTruthy();

  console.log({
    baseURL,
    hasConsumerKey: !!consumerKey,
    hasConsumerSecret: !!consumerSecret,
  });

  const apiContext = await request.newContext({
  baseURL,
});

  try {
   const response = await apiContext.post(
  `/wp-json/wc/v3/products?consumer_key=${encodeURIComponent(consumerKey!)}&consumer_secret=${encodeURIComponent(consumerSecret!)}`,
  {
    data: {
      name: 'Playwright API Test Product',
      type: 'simple',
      regular_price: '499',
      description: 'Product created through Playwright API testing.',
      status: 'publish',
    },
  }
);

    const responseBody = await response.text();

    console.log('HTTP Status:', response.status());
    console.log('API Response:', responseBody);

    expect(
      response.status(),
      `WooCommerce API error: ${responseBody}`
    ).toBe(201);

    const product = JSON.parse(responseBody);

    expect(product.id).toBeTruthy();
    expect(product.name).toBe('Playwright API Test Product');
    expect(product.regular_price).toBe('499');

    console.log('Created product ID:', product.id);
  } finally {
    await apiContext.dispose();
  }
});
