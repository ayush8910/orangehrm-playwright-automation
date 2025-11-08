import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import { DashboardPage } from '../../pages/dashboard.page.js';
import { BuzzPage } from '../../pages/buzz.page.js';

test('Create a buzz post', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const buzz = new BuzzPage(page);

  await login.load();
  await login.login('Admin', 'admin123');
  await dashboard.navigateTo('Buzz');

  await buzz.createPost('This is an automated test post ' + Date.now());
});
