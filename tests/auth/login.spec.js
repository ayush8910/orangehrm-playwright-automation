import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import testData from '../../test-data/testData.json' assert { type: 'json' };

test.describe('Auth', () => {
  test('Valid login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.load();
    await login.login(testData.admin.username, testData.admin.password);
    await login.verifyLoggedIn();
  });

  test('Invalid login shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.load();
    await login.login('baduser', 'badpass');
    await page.locator('div[role="alert"], .oxd-alert').waitFor();
  });
});
