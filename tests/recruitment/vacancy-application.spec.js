import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page.js';
import { DashboardPage } from '../../pages/dashboard.page.js';
import { RecruitmentPage } from '../../pages/recruitment.page.js';
import testData from '../../test-data/testData.json' assert { type: 'json' };

test('Create vacancy', async ({ page }) => {
  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);
  const rec = new RecruitmentPage(page);

  await login.load();
  await login.login(testData.admin.username, testData.admin.password);
  await dashboard.navigateTo('Recruitment');

  await rec.createVacancy(testData.vacancy.jobTitle, testData.vacancy.vacancyName, testData.vacancy.hiringManager, testData.vacancy.numPositions);
});
