import { Page, Locator, expect } from '@playwright/test';

export class AeLoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;
  readonly loggedInAs: Locator;

  constructor(private page: Page) {
    this.email = page.locator('[data-qa="login-email"]');
    this.password = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.error = page.getByText('Your email or password is incorrect!');
    this.loggedInAs = page.getByText(/Logged in as/);
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async expectLoggedInAs(name: string) {
    await expect(this.loggedInAs).toContainText(name);
  }

  async expectLoginError() {
    await expect(this.error).toBeVisible();
  }
}