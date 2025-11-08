import { expect } from '@playwright/test';
export class AdminPage {
  constructor(page) {
    this.page = page;
    this.userMgmt = page.locator('a:has-text("User Management")');
    this.usersMenu = page.locator('a:has-text("Users")');
    this.addUserBtn = page.locator('button:has-text("Add")');
    this.userRoleSelect = page.locator('label:has-text("User Role") >> .. select');
    this.employeeNameInput = page.locator('input[placeholder="Type for hints..."]');
    this.usernameInput = page.locator('input[name="username"]');
    this.statusSelect = page.locator('label:has-text("Status") >> .. select');
    this.password = page.locator('input[name="password"]');
    this.confirmPassword = page.locator('input[name="confirmPassword"]');
    this.saveBtn = page.locator('button:has-text("Save")');
    this.searchUsername = page.locator('input[placeholder="Username"]');
    this.searchBtn = page.locator('button:has-text("Search")');
    this.rows = page.locator('div[role="row"]');
  }

  async gotoUsers() {
    await this.userMgmt.click();
    await this.usersMenu.click();
  }

  async addUser({ userRole = 'ESS', employeeName, username, status = 'Enabled', password }) {
    await this.addUserBtn.click();
    await this.page.waitForTimeout(500);
    await this.page.selectOption(this.userRoleSelect, userRole);
    await this.fill(this.employeeNameInput, employeeName);
    await this.fill(this.usernameInput, username);
    await this.page.selectOption(this.statusSelect, status);
    await this.fill(this.password, password);
    await this.fill(this.confirmPassword, password);
    await this.click(this.saveBtn);
    await expect(this.page.locator('div:has-text("Successfully Saved")')).toBeVisible();
  }

  async searchUserByUsername(username) {
    await this.fill(this.searchUsername, username);
    await this.click(this.searchBtn);
    await expect(this.page.locator(`text=${username}`)).toBeVisible();
  }

  async fill(locator, text) {
    await locator.fill(text);
  }
  async click(locator) {
    await locator.click();
  }
}
