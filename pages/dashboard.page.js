export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.pimNav = page.locator('a[role="link"] >> text=PIM');
    this.adminNav = page.locator('a[role="link"] >> text=Admin');
    this.leaveNav = page.locator('a[role="link"] >> text=Leave');
    this.recruitmentNav = page.locator('a[role="link"] >> text=Recruitment');
    this.myInfoNav = page.locator('a[role="link"] >> text=My Info');
    this.directoryNav = page.locator('a[role="link"] >> text=Directory');
    this.performanceNav = page.locator('a[role="link"] >> text=Performance');
    this.timeNav = page.locator('a[role="link"] >> text=Time');
    this.maintenanceNav = page.locator('a[role="link"] >> text=Maintenance');
    this.claimNav = page.locator('a[role="link"] >> text=Claim');
    this.buzzNav = page.locator('a[role="link"] >> text=Buzz');
  }

  async navigateTo(moduleName) {
    switch (moduleName) {
      case 'PIM': await this.pimNav.click(); break;
      case 'Admin': await this.adminNav.click(); break;
      case 'Leave': await this.leaveNav.click(); break;
      case 'Recruitment': await this.recruitmentNav.click(); break;
      case 'My Info': await this.myInfoNav.click(); break;
      case 'Directory': await this.directoryNav.click(); break;
      case 'Performance': await this.performanceNav.click(); break;
      case 'Time': await this.timeNav.click(); break;
      case 'Maintenance': await this.maintenanceNav.click(); break;
      case 'Claim': await this.claimNav.click(); break;
      case 'Buzz': await this.buzzNav.click(); break;
      default: throw new Error('Unknown module ' + moduleName);
    }
  }
}
