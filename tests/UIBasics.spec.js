const {test, expect} = require('@playwright/test'); // expect is used for assertions and test is used to define test cases
//old method of defining test cases
test.describe.configure({mode:'parallel'}); // to run tests in parallel, if the test cases are interconnected use 'serial' instead of 'parallel'
test('first Playwright test',async function(){  
});//async means the function will return a promise and we can use await inside the function
//new method of defining test cases using browser context
test('browserContext Playwright test',async ({browser})=>{
    const context = await browser.newContext();//creating a new browser context
    const page = await context.newPage();//creating a new page in the browser context
    await page.goto("https://www.google.com");//navigating to google.com
    console.log(await page.title());//printing the title of the page  
});
// using page context directly
test('Page Playwright test',async ({page})=>{
    await page.goto("https://www.google.com");//navigating to google.com
    console.log(await page.title());//printing the title of the page
    await expect(page).toHaveTitle("Google");//assertion to check if the title is "Google"
});
test('login test',async ({page})=>{
    await page.goto("https://www.saucedemo.com");
    await page.locator("#user-name").fill("standarduser");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    console.log(await page.locator("h3[data-test='error']").textContent());
    await test.expect(page.locator("h3[data-test='error']"))
    .toHaveText("Epic sadface: Username and password do not match any user in this service");
    //with correct username and password
    await page.locator("#user-name").fill("");//clearing the username field
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    console.log(await page.locator(".inventory_item_name").first().textContent());// . for class and # for id
    console.log(await page.locator(".inventory_item_name").nth(1).textContent());// to get the second item
    const allTitles=await page.locator(".inventory_item_name").allTextContents();
    console.log(allTitles);
   // await page.pause();//pausing the test execution to see the browser state
    //all assertions are available in playwright.dev/docs/test-assertions
   });

   test('UI Controls',async ({page})=>{ 
    await page.goto("https://selenium.qabible.in/index.php");
    await page.locator("//a[normalize-space()='Input Form']").click();
    await page.locator("a[href='check-box-demo.php']").click();
    await page.locator("#gridCheck").check();
    expect(await page.locator("#gridCheck").isChecked()); //assertion to check if the checkbox is checked, await inside as ischecked() returns a promise
    await page.locator("a[href='radio-button-demo.php']").click();
    await page.locator("#inlineRadio1").check();
    await page.locator("//input[@id='inlineRadio24']").click();
    await expect(page.locator("//input[@id='inlineRadio24']")).toBeChecked();//assertion to check if the radio button is not checked
    await page.locator("a[href='select-input.php']").click();
    await page.locator("#single-input-field").selectOption("Yellow");
    await expect(page.locator("#single-input-field")).toHaveValue("Yellow");//assertion to check if the selected value is Yellow
    await page.locator("a[href='form-submit.php']").click();
    await page.locator("#validationCustom01").fill("Margaret");
    await page.locator("#validationCustom02").fill("James");
    await page.locator("#validationCustomUsername").fill("margaretjames");
    await page.locator("#validationCustom03").fill("Paris");
    await page.locator("#validationCustom04").fill("Rueil");
    await page.locator("#validationCustom05").fill("92500");
    await page.locator("#invalidCheck").check();
    await page.locator("button[type='submit']").click();
    await page.locator("//a[normalize-space()='Simple Form Demo']").click();
    await page.locator("#single-input-field").fill("Hello");
    await page.locator("#button-one").click();
    await expect(page.locator("#message-one")).toHaveText("Your Message : Hello");//assertion to check if the message is correct
    //await page.pause();
   });

   test('Child Window and New Tab handling',async ({browser})=>{ // broweser is needed to create new context
    const context = await browser.newContext();
    const page = await context.newPage(); //main page or parent window
    await page.goto("https://google.com");
    //opening a child window
    const [childpage]=await Promise.all([// more than one async operation - means we use Promise.all for better performance
        context.waitForEvent('page'), //waiting for the new page event
        page.evaluate(() => window.open('https://www.saucedemo.com')) //opening a new window
    ]);

    const newTab=await context.newPage(); //new tab
    await newTab.goto('https://google.com');
    console.log('Child Window and new Tab opened successfully');
    //await page.pause();
   });
//Special Locators in Playwright
   test('Playwright Special Locators',async ({page})=>{
    await page.goto('https://selenium.qabible.in/index.php');
    //await page.locator("//a[normalize-space()='Input Form']").click();
    await page.getByRole('link',{name:'Input Form'}).click(); //using role locator
    //await page.locator("a[href='check-box-demo.php']").click();
    await page.getByRole('link',{name:'Checkbox Demo'}).click(); //using role locator
    await page.getByLabel("Click on this check box").check(); //using label locator
    //await page.locator("a[href='radio-button-demo.php']").click();
    await page.getByRole('link',{name:'Radio Buttons Demo'}).click();
    await page.getByLabel("45 to 60").check(); 
   //await page.locator("a[href='select-input.php']").click();
    await page.getByRole('link',{name:'Select Input'}).click();
    await page.getByLabel("Select Color").selectOption("Yellow");
    //await page.locator("//a[normalize-space()='Form Submit']").click();
    await page.getByRole('link',{name:'Form Submit',exact: true}).click(); //exact match to avoid ambiguity - Ajax Form Submit present here
   //await page.getByRole('link',{name:'Form Submit'}).click(); 
    await page.getByPlaceholder("First name").fill("Margaret");
    await page.getByPlaceholder("Last name").fill("James");
    await page.getByPlaceholder("Username").fill("margaretjames");
    await page.getByPlaceholder("City").fill("Paris");
    await page.getByPlaceholder("State").fill("Rueil");
    await page.getByPlaceholder("Zip").fill("92500");
    await page.getByLabel("Agree to terms and conditions").check();
    await page.getByRole('button',{name:'Submit form'}).click();
    //await page.locator("//a[normalize-space()='Simple Form Demo']").click();
    await page.getByRole('link',{name:'Simple Form Demo'}).click();
    await page.getByPlaceholder("Message").fill("Hello");
    await page.getByRole('button',{name:'Show Message'}).click();
    await page.getByText("Your Message : Hello").isVisible();//assertion to check if the message is correct
    await page.getByRole('link',{name:'Home'}).click();//navigating back to home using role locator href
    //await page.pause();
   });