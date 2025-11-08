import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import { DashboardPage } from '../../pages/dashboard.page.js';
import { MyInfoPage } from '../../pages/myinfo.page.js';
import testData from '../../test-data/testData.json' assert { type: 'json' };

test('Edit my profile', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const myInfo = new MyInfoPage(page);

  await login.load();
  await login.login(testData.admin.username, testData.admin.password);
  await dashboard.navigateTo('My Info');

  await myInfo.editProfile(testData.employee.updatedFirstName, testData.employee.updatedLastName);
});
