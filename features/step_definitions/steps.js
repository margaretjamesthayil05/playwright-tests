const { Given, When, Then } = require("@cucumber/cucumber");
const POManager = require("../../pageobjects/POManager");
const {test,expect } = require("@playwright/test");

Given('Enter the username {string} and password {string} for login and click the login button',async function (username, password) {
           // Write code here that turns the phrase above into concrete actions
            this.poManager = new POManager(this.page);// create world scope poManager object
            const login = this.poManager.getLogin(); 
            await login.goto();
            await login.validLogin(username,password);
         });
When('The product {string} is selected and Add to Cart button is clicked',async function (prodcuctName) {
            this.dashboard = this.poManager.getDashboard();
           await this.dashboard.selectProduct(prodcuctName);
         });        
Then('The selected product is added to the Cart and then we click the checkout button',async function () {
          await this.dashboard.moveToCart();
          const cart = this.poManager.getCart();
          await cart.getChecked();
          await cart.onCheckout();
         });
When('I enter the shipping information with firstname, lastname and postal code and click on the continue button',async function () {
          const userdetails = this.poManager.getUserDetails();
          await userdetails.enterDetails("Margaret","James","92500");
          await userdetails.clickContinue();
         });
Then('I can see the order summary with Sauce Lab Backpack',async function () {
          this.summary = this.poManager.getSummary();
          await this.summary.getSummary();
         });
When('I click on the finish button',async function () {
           await this.summary.clickFinish();
         });
Then('I should see the order confirmation message THANK YOU FOR YOUR ORDER',async function () {
            test.expect(await this.page.locator(".complete-header")).toHaveText("Thank you for your order!");
         });
// Second Scenario Steps         
Given('Login to ecommerce application with {string} as username and {string} as password',async function (username, passsword) {
           await this.page.goto("https://www.saucedemo.com");
            await this.page.locator("#user-name").fill(username);
            await this.page.locator("#password").fill(passsword);
            await this.page.locator("#login-button").click();
         });
 Then('Verify Error message is displayed',async function () {
            console.log(await this.page.locator("h3[data-test='error']").textContent());
            await test.expect(this.page.locator("h3[data-test='error']")).toHaveText("Epic sadface: Username and password do not match any user in this service");
    
         });