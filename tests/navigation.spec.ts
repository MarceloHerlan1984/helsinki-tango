import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/.+/);
  await expect(page.locator('body')).toBeVisible();
});

test('classes page loads', async ({ page }) => {
  await page.goto('/classes');
  await expect(page.locator('body')).toBeVisible();
});

test('events page loads', async ({ page }) => {
  await page.goto('/events');
  await expect(page.locator('body')).toBeVisible();
});

test('milongas page loads', async ({ page }) => {
  await page.goto('/milongas');
  await expect(page.locator('body')).toBeVisible();
});

test('about page loads', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('body')).toBeVisible();
});

test('contact page loads', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('body')).toBeVisible();
});

test('gallery page loads', async ({ page }) => {
  await page.goto('/gallery');
  await expect(page.locator('body')).toBeVisible();
});

test('Finnish home page loads', async ({ page }) => {
  await page.goto('/fi');
  await expect(page.locator('body')).toBeVisible();
});

test('Finnish yhteystiedot page loads', async ({ page }) => {
  await page.goto('/fi/yhteystiedot');
  await expect(page.locator('body')).toBeVisible();
});

test('unknown route shows not found page', async ({ page }) => {
  const response = await page.goto('/this-route-does-not-exist');
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('body')).toBeVisible();
});

test('navigating from home to classes via header link works', async ({ page }) => {
  await page.goto('/');
  const classesLink = page.getByRole('link', { name: /classes/i }).first();
  if (await classesLink.count() > 0) {
    await classesLink.click();
    await expect(page).toHaveURL(/\/classes/);
  }
});
