import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import { DashboardPage } from '../../pages/dashboard.page.js';
import { LeavePage } from '../../pages/leave.page.js';
import testData from '../../test-data/testData.json' assert { type: 'json' };

test('Assign leave to employee', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const leave = new LeavePage(page);

  await login.load();
  await login.login(testData.admin.username, testData.admin.password);
  await dashboard.navigateTo('Leave');

  await leave.assignLeave(testData.leave.employee, testData.leave.type, testData.leave.from, testData.leave.to);
});
