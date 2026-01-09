const { test,expect } = require('@playwright/test');
test('PopUp Validations', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');  
    await expect(page.locator("h3[data-test='error']")).toBeHidden();
    await page.locator("#login-button").click();
    await expect(page.locator("h3[data-test='error']")).toBeVisible();
    await page.goto("https://selenium.qabible.in/");
    await page.locator("#alert-modal").click(); //alert popup
    await page.locator("a[href='javascript-alert.php']").click(); 
    await page.locator(".btn.btn-warning").click(); //btn warning
    page.on('dialog', dialog => dialog.accept());
    await page.locator(".btn.btn-warning").click(); ////btn warning
    page.on('dialog', dialog => dialog.dismiss());
    await page.locator("#others").hover(); //mouse hover
    await page.goto("https://demoqa.com/frames");
    const framepage = page.frameLocator("#frame1");
    console.log(await framepage.locator("#sampleHeading").textContent());
   // await page.pause();
});
test('Screenshots', async ({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await expect(page.locator("h3[data-test='error']")).toBeHidden();
    await page.locator("#login-button").click();
    await page.locator("h3[data-test='error']").screenshot({path:'Error.png'});
    await expect(page.locator("h3[data-test='error']")).toBeVisible();
    await page.screenshot({path:'Error1.png'});
   // await page.pause();
});