const { Before, AfterStep, Status, After } = require("@cucumber/cucumber");
const { chromium } = require("@playwright/test");
Before(async function () {
    console.log("This will run before each scenario -- Before Hook");
    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    this.page = await context.newPage();// create world scope page object          
  });
 // After each step hook to take screenshot on failure 
AfterStep(async function ({result}) {
   if (result.status === Status.FAILED) {
    const buffer = await this.page.screenshot();
    await this.page.screenshot({ path: 'screenshot1.png'});
    this.attach(buffer.toString('base64'), 'base64:image/png');
    console.log("Screenshot Loggged!!");
   }
  });
// After all scenarios hook to close the browser
  After(async function () {
    console.log("This will run after each scenario -- After Hook");
    await this.page.close();
  });