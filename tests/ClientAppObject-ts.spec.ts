//Page Object Model of ClientApp
//const {expect,test} = require("@playwright/test");
//const Login = require("../pageobjects/Login");
//const Cart = require("../pageobjects/Cart");
//const UserDetails = require("../pageobjects/userDetails");
//const Summary = require("../pageobjects/Summary");
//const Dashboard = require("../pageobjects/Dashboard");
import { test } from "@playwright/test";
import POManager from "../pageobjects-ts/POManager";
const testData = JSON.parse(JSON.stringify(require('../util/placeorderTestData.json')));
///const { customTest } = require('../util/test-base-ts');
import { customTest } from '../util/test-base-ts';
test('@web Page Object pattern :Shopping cart automation',async ({page})=>{
    const poManager = new POManager(page);
    const login = poManager.getLogin(); // object returned from POManager
    //const login = new Login(page);
    await login.goto();
    await login.validLogin(testData.username,testData.password);
    
    //const dashboard = new Dashboard(page);
    const dashboard = poManager.getDashboard();
    await dashboard.selectProduct(testData.prodcuctName);
    await dashboard.moveToCart();
    
    //const cart = new Cart(page);
    const cart = poManager.getCart();
    await cart.getChecked();
    await cart.onCheckout();

    //const userdetails = new UserDetails(page);
    const userdetails = poManager.getUserDetails();
    await userdetails.enterDetails("Margaret","James","92500");
    await userdetails.clickContinue();

    //const summary = new Summary(page);
    const summary = poManager.getSummary();
    await summary.getSummary();
    await summary.clickFinish();

    test.expect(await page.locator(".complete-header")).toHaveText("Thank you for your order!");//assertion to check if the order is completed
    //await page.pause();
});

customTest.only('Playwright Customized Test', async ({page, testDataForOrder}) => {
    const poManager = new POManager(page);
    const login = poManager.getLogin();
    await login.goto();
    await login.validLogin(testDataForOrder.username,testDataForOrder.password);
    
   // const dashboard = new Dashboard(page);
    const dashboard = poManager.getDashboard();
    await dashboard.selectProduct(testDataForOrder.prodcuctName);
    await dashboard.moveToCart();
    
    //const cart = new Cart(page);
    const cart = poManager.getCart();
    await cart.getChecked();
    await cart.onCheckout();

    //await page.pause();
});
