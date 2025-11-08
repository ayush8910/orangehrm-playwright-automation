import { expect } from '@playwright/test';
export class MyInfoPage {
  constructor(page) {
    this.page = page;
    this.myInfoTab = page.locator('a:has-text("My Info")');
    this.editBtn = page.locator('button:has-text("Edit")');
    this.firstName = page.locator('input[name="firstName"]');
    this.lastName = page.locator('input[name="lastName"]');
    this.saveBtn = page.locator('button:has-text("Save")');
  }

  async editProfile(first, last) {
    await this.myInfoTab.click();
    await this.editBtn.click();
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.saveBtn.click();
    await expect(this.page.locator('div:has-text("Successfully Updated")')).toBeVisible();
  }
}
