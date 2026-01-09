import { defineConfig, devices, expect } from '@playwright/test';
import test from 'node:test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
const config=({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 30*1000
  },
  reporter:'html',//generating html report after test execution 
  use:{
    browserName:'chromium',
    headless:false,//to see the browser action set headless to false
    screenshot:'on',//to take screenshot on failure
    trace:'on',//to collect trace on failure
  }
});
module.exports=config;//exporting the config object to use in the project

//npx playwright test UIBasics.spec.js --debug to run a specific test file in debug mode
////npx playwright show-report to view the report after test execution
//npx playwright codegen https://www.saucedemo.com to generate code for the given url
