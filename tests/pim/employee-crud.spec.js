import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import { DashboardPage } from '../../pages/dashboard.page.js';
import { PIMPage } from '../../pages/pim.page.js';
import testData from '../../test-data/testData.json' assert { type: 'json' };
import { uniqueId } from '../../utils/helpers.js';

test('Add and search employee', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const pim = new PIMPage(page);

  await login.load();
  await login.login(testData.admin.username, testData.admin.password);
  await login.verifyLoggedIn();

  await dashboard.navigateTo('PIM');

  const first = `${testData.employee.firstName}_${uniqueId()}`;
  const last = testData.employee.lastName;

  await pim.addEmployee(first, last);
  await pim.searchEmployee(first);
});
