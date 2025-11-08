import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import { DashboardPage } from '../../pages/dashboard.page.js';
import { AdminPage } from '../../pages/admin.page.js';
import testData from '../../test-data/testData.json' assert { type: 'json' };
import { uniqueId } from '../../utils/helpers.js';

test('Create user in Admin -> Users', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const admin = new AdminPage(page);
  await login.load();
  await login.login(testData.admin.username, testData.admin.password);

  await dashboard.navigateTo('Admin');
  await admin.gotoUsers();

  const username = `${testData.user.newUser.userName}_${uniqueId('u')}`;
  await admin.addUser({
    userRole: 'ESS',
    employeeName: testData.user.newUser.employeeName,
    username,
    status: 'Enabled',
    password: testData.user.newUser.password
  });

  await admin.searchUserByUsername(username);
});
