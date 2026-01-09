//const base = require('@playwright/test');
import { test as baseTest } from '@playwright/test';
interface TestDataForOrder {
    username: string;
    password: string;
    prodcuctName: string;
}
export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>({
    testDataForOrder:{
        username: "standard_user",
        password: "secret_sauce",
        prodcuctName: "Sauce Labs Backpack"
    }
});