const base = require('@playwright/test');
exports.customTest = base.test.extend({
    testDataForOrder:{
        username: "standard_user",
        password: "secret_sauce",
        prodcuctName: "Sauce Labs Backpack"
    }
});