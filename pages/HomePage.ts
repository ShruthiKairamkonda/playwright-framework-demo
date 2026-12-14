import { Page, Locator, expect } from '@playwright/test';
export class HomePage {
  readonly heading: Locator; readonly getStarted: Locator;
  constructor(private page: Page) {
    this.heading = page.getByRole('heading', { name: /Playwright enables/ });
    this.getStarted = page.getByRole('link', { name: 'Get started' });
  }
  async goto() { await this.page.goto('/'); }
  async expectLoaded() { await expect(this.heading).toBeVisible(); }
}
