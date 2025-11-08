import { expect } from '@playwright/test';

export class PIMPage {
  constructor(page) {
    this.page = page;
    this.addBtn = page.locator('button:has-text("Add")');
    this.firstName = page.locator('input[name="firstName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.saveBtn = page.locator('button:has-text("Save")');
    this.employeeListTab = page.locator('a:has-text("Employee List")');
    this.searchName = page.locator('input[placeholder="Type for hints..."]');
    this.searchBtn = page.locator('button:has-text("Search")');
  }

  async goToEmployeeList() {
    await this.employeeListTab.click();
  }

  async addEmployee(firstName, lastName) {
    await this.addBtn.click();
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.saveBtn.click();
    await expect(this.page.locator('h6')).toContainText('Personal Details');
  }

  async searchEmployee(name) {
    await this.searchName.fill(name);
    await this.searchBtn.click();
    await expect(this.page.locator(`text=${name}`)).toBeVisible();
  }
}
