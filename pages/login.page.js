import { expect } from '@playwright/test';
import { BasePage } from './basePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginBtn = page.locator('button[type="submit"]');
  }

  async load() {
    await this.goto('/');
    await expect(this.page).toHaveTitle(/OrangeHRM/);
  }

  async login(username, password) {
    await this.fill(this.username, username);
    await this.fill(this.password, password);
    await this.click(this.loginBtn);
  }

  async verifyLoggedIn() {
    await expect(this.page.locator('header')).toBeVisible();
  }
}
