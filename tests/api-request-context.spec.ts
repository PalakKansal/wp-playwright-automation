
import { test, expect, request } from '@playwright/test';

test('API request context - GET post details', async () => {

  // Create an independent API request context
  const apiContext = await request.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com',
  });

  // Send a GET request
  const response = await apiContext.get('/posts/1');

  // Verify HTTP status
  expect(response.status()).toBe(200);

  // Read JSON response
  const data = await response.json();

  // Validate response properties
  expect(data.id).toBe(1);
  expect(data.userId).toBe(1);
  expect(data.title).toBeTruthy();
  expect(data.body).toBeTruthy();

  // Close API context
  await apiContext.dispose();
});


test('POST - Create a new post', async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com',
  });

  const response = await apiContext.post('/posts', {
    data: {
      title: 'Playwright API Testing',
      body: 'Practising POST requests',
      userId: 1,
    },
  });

  expect(response.status()).toBe(201);

  const data = await response.json();

  expect(data.title).toBe('Playwright API Testing');
  expect(data.body).toBe('Practising POST requests');
  expect(data.userId).toBe(1);
  expect(data.id).toBeTruthy();

  await apiContext.dispose();
});

test('PUT - Update an existing post', async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com',
  });

  const response = await apiContext.put('/posts/1', {
    data: {
      id: 1,
      title: 'Updated Playwright Post',
      body: 'Testing PUT request',
      userId: 1,
    },
  });

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(data.title).toBe('Updated Playwright Post');
  expect(data.body).toBe('Testing PUT request');

  await apiContext.dispose();
});

test('DELETE - Delete an existing post', async () => {
  const apiContext = await request.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com',
  });

  const response = await apiContext.delete('/posts/1');

  expect(response.status()).toBe(200);

  await apiContext.dispose();
});
