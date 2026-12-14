import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
test.describe('Home page', () => {
  test('loads with hero heading', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto(); await home.expectLoaded();
  });
  test('API health check pattern', async ({ request }) => {
    const res = await request.get('https://playwright.dev/');
    expect(res.ok()).toBeTruthy();
  });
});
