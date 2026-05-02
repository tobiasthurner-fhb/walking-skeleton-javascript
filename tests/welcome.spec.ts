import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3000');
});

test('zeigt das React Router Logo an', async ({ page }) => {
  throw new Error('nicht implementiert');
});

test('zeigt das Name-Label an', async ({ page }) => {
  throw new Error('nicht implementiert');
});

test('zeigt das Eingabefeld mit Placeholder "Dein Name"', async ({ page }) => {
  throw new Error('nicht implementiert');
});

test('zeigt den Absenden-Button an', async ({ page }) => {
  throw new Error('nicht implementiert');
});

test('zeigt nach dem Absenden eine Begrüßung an', async ({ page }) => {
  throw new Error('nicht implementiert');
});

test('zeigt den "What\'s next?" Bereich an', async ({ page }) => {
  throw new Error('nicht implementiert');
});

test('zeigt einen Link zu den React Router Docs an', async ({ page }) => {
  throw new Error('nicht implementiert');
});

test('zeigt einen Link zum Discord-Server an', async ({ page }) => {
  throw new Error('nicht implementiert');
});
