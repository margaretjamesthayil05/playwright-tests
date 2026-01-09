import test from "@playwright/test";
//Using special locators for client app
test('@web Client App login', async ({page})=>{
    await page.goto("https://www.saucedemo.com");
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button',{name:'Login'}).click();
    await page.waitForLoadState('networkidle');//waiting for the page to load completely
    //await page.locator(".inventory_item_name").first().waitFor(); // How to get any element without refering to Text
    await page.getByText('Sauce Labs Backpack').waitFor();
    await page.getByText('Sauce Labs Backpack').isVisible();
    await page.getByText('Sauce Labs Backpack').click();
    // adding the product to the cart
    await page.getByRole('button',{name:'Add to cart',exact:true}).click();
    // const titles = await page.locator(".inventory_item_name").allTextContents();
    // console.log(titles);
    // await test.expect(titles.length).toBe(6);//asserting that there are 6 items in the inventory    
    // const prodcuctName = "Sauce Labs Backpack";
    // const count = await page.locator(".inventory_item_name").count();
    // for(let i=0;i<count;i++){
    //     if(await page.locator(".inventory_item_name").nth(i).textContent()===prodcuctName){
    //         await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click();
    //         break;
    //     }
    // }
    await page.locator(".shopping_cart_link").click();  // How to locate image with special locators??
    await page.locator(".inventory_item_name").waitFor();
    //const bool= await page.locator(".inventory_item_name").isVisible(); // How to be generic ?
    const bool= await page.getByText('Sauce Labs Backpack').isVisible();
    console.log(`Is the product added to cart: ${bool}`);
    test.expect(bool).toBeTruthy();
    //await page.locator("#checkout").click();
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.getByPlaceholder('First Name').fill("Margaret");
    await page.getByPlaceholder('Last Name').fill("James");
    await page.getByPlaceholder('Zip/Postal Code').fill("92500");
    //await page.locator("#continue").click();
    await page.getByRole('button',{name:'Continue'}).click();
    //await page.locator(".summary_info").waitFor();//waiting for the summary info to be visible
    await page.getByText('Checkout: Overview').waitFor();
    //const itemTotal=await page.locator(".summary_subtotal_label").textContent(); //How to be generic here with special locators??
    const itemTotal=await page.getByText('Item total: $29.99').textContent();
    console.log(itemTotal);
    test.expect(itemTotal).toContain("Item total: $29.99");//assertion to check if the item total is correct
    //await page.locator("#finish").click();
    await page.getByRole('button',{name:'Finish'}).click();
    //test.expect(await page.locator(".complete-header")).toHaveText("Thank you for your order!");//assertion to check if the order is completed
    test.expect(await page.getByText('Thank you for your order!').isVisible());//assertion to check if the order is completed
    //await page.pause();//pausing the test execution to see the browser state
});