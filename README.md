# OrangeHRM — Playwright Automation (Comprehensive)

This repository contains a full Playwright automation framework for the OrangeHRM demo site.

## Features
- Page Object Model (POM)
- Tests for many modules: Auth, Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Directory, Maintenance, Claim, Buzz
- HTML reports & videos on retries
- GitHub Actions CI workflow

## Setup
1. Clone repo
2. `npm install`
3. `npm run install:browsers`
4. `npm test` (or `npm run test:headed` to see browser)

## Report
- After running tests, HTML report is in `playwright-report/index.html`
- Use `npm run report` to open

## Notes
- Tests use the OrangeHRM demo: https://opensource-demo.orangehrmlive.com/
- Selectors are built to be resilient, but small tweaks may be needed if OrangeHRM updates DOM.
