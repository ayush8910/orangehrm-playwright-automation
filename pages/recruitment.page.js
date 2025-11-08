import { expect } from '@playwright/test';
export class RecruitmentPage {
  constructor(page) {
    this.page = page;
    this.vacanciesTab = page.locator('a:has-text("Vacancies")');
    this.addBtn = page.locator('button:has-text("Add")');
    this.jobTitleSelect = page.locator('label:has-text("Job Title") >> .. select');
    this.vacancyName = page.locator('input[name="vacancyName"]');
    this.hiringManager = page.locator('input[placeholder="Type for hints..."]');
    this.numPositions = page.locator('input[name="noOfPositions"]');
    this.saveBtn = page.locator('button:has-text("Save")');
  }

  async createVacancy(jobTitle, vacancyName, hiringManager, numPositions) {
    await this.vacanciesTab.click();
    await this.addBtn.click();
    await this.page.selectOption(this.jobTitleSelect, { label: jobTitle });
    await this.vacancyName.fill(vacancyName);
    await this.hiringManager.fill(hiringManager);
    await this.numPositions.fill(numPositions);
    await this.saveBtn.click();
    await expect(this.page.locator('div:has-text("Successfully Saved")')).toBeVisible();
  }
}
