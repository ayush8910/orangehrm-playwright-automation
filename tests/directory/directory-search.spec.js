import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import { DashboardPage } from '../../pages/dashboard.page.js';
import { DirectoryPage } from '../../pages/directory.page.js';
import testData from '../../test-data/testData.json' assert { type: 'json' };

test('Search directory', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const directory = new DirectoryPage(page);

  await login.load();
  await login.login(testData.admin.username, testData.admin.password);
  await dashboard.navigateTo('Directory');

  await directory.search(testData.search.directoryName);
});
