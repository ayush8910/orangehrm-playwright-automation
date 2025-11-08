import { expect } from '@playwright/test';
export class LeavePage {
  constructor(page) {
    this.page = page;
    this.assignLeaveBtn = page.locator('button:has-text("Assign Leave")');
    this.employeeNameInput = page.locator('input[placeholder="Type for hints..."]');
    this.leaveTypeSelect = page.locator('label:has-text("Leave Type") >> .. select');
    this.fromDate = page.locator('input[name="from"]');
    this.toDate = page.locator('input[name="to"]');
    this.assignBtn = page.locator('button:has-text("Assign")');
  }

  async assignLeave(employeeName, type, from, to) {
    await this.assignLeaveBtn.click();
    await this.employeeNameInput.fill(employeeName);
    await this.page.selectOption(this.leaveTypeSelect, { label: type });
    await this.fromDate.fill(from);
    await this.toDate.fill(to);
    await this.assignBtn.click();
    await expect(this.page.locator('div:has-text("Successfully Assigned")')).toBeVisible();
  }
}
