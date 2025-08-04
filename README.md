# Playwright Test Automation Project for Web app

## Overview

This repository contains automated tests for Web app. The tests are built using Playwright, Typescript and follow best practices for test automation.

## Tech Stack

Playwright – End-to-end testing framework
Node.js – Required to run Playwright
TypeScript - Decided by QA lead and is used by other members of Web team

--------------------------------------------------------------------------

## Project Structure

/tests                - Contains test scripts - will be sorted according to Test Rail test structure
/pages                - Page Object Model (POM) files - will be sorted by order on web app
/utils                - Utility/helper functions
/playwright.config.ts - Playwright configuration file

--------------------------------------------------------------------------

## Setup Instructions

>Clone the repository:

git clone *your-repo-url*

cd *your-project-folder*

>Install dependencies:

npm install

>Install Playwright browsers:

npx playwright install

---------------------------------------------------------------------------

## Running Tests:

>To run all tests, use:
npx playwright test

>To run a specific test file:
npx playwright test tests/example.spec.ts

>To run tests in headed mode (with a browser UI):
npx playwright test --headed

>To generate and open the test report:
npx playwright show-report

-----------------------------------------------------------------------------

## Writing New Tests

1. Create a new test file inside the /tests folder (follow Test Rail tests file structure).

2. Use the Playwright API to interact with the web application.

3. Follow the Page Object Model (POM) for better test maintainability.

-----------------------------------------------------------------------------

## Contributing

Create a new branch for your changes.

Submit a Merge Request (MR) for review.

Follow coding standards and best practices according to https://playwright.dev/docs/best-practices .

## License

Project is for internal use. Contact Igor for more details.
