import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/tenants', (route) => route.fulfill({ status: 200 }));
  await page.goto('/');
});

test('zeigt das React Router Logo an', async ({ page }) => {
  await expect(page.getByAltText('React Router').first()).toBeVisible();
});

test('zeigt das Name-Label an', async ({ page }) => {
  await expect(page.getByText('Name')).toBeVisible();
});

test('zeigt das Eingabefeld mit Placeholder "Dein Name"', async ({ page }) => {
  await expect(page.getByPlaceholder('Dein Name')).toBeVisible();
});

test('zeigt den Absenden-Button an', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Absenden' })).toBeVisible();
});

test('sendet den Namen per POST an die API', async ({ page }) => {
  let requestBody: unknown;

  await page.route('**/api/tenants', (route) => {
    requestBody = JSON.parse(route.request().postData() ?? '{}');
    return route.fulfill({ status: 200 });
  });

  await page.getByPlaceholder('Dein Name').fill('Max');
  await page.getByRole('button', { name: 'Absenden' }).click();

  await expect(page.getByText('Hallo, Max!')).toBeVisible();
  expect(requestBody).toEqual({ name: 'Max' });
});

test('zeigt nach dem Absenden eine Begrüßung an', async ({ page }) => {
  await page.getByPlaceholder('Dein Name').fill('Max');
  await page.getByRole('button', { name: 'Absenden' }).click();
  await expect(page.getByText('Hallo, Max!')).toBeVisible();
});

test('zeigt den "What\'s next?" Bereich an', async ({ page }) => {
  await expect(page.getByText("What's next?")).toBeVisible();
});

test('zeigt einen Link zu den React Router Docs an', async ({ page }) => {
  const link = page.getByRole('link', { name: 'React Router Docs' });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', 'https://reactrouter.com/docs');
});

test('zeigt einen Link zum Discord-Server an', async ({ page }) => {
  const link = page.getByRole('link', { name: 'Join Discord' });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', 'https://rmx.as/discord');
});
