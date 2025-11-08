import { expect } from '@playwright/test';
export class DirectoryPage {
  constructor(page) {
    this.page = page;
    this.searchName = page.locator('input[placeholder="Type for hints..."]');
    this.searchBtn = page.locator('button:has-text("Search")');
  }

  async search(name) {
    await this.searchName.fill(name);
    await this.searchBtn.click();
    await expect(this.page.locator(`text=${name}`)).toBeVisible();
  }
}
