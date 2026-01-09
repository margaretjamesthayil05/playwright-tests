import test from "@playwright/test";

test('@web Client App login', async ({page})=>{
    await page.goto("https://www.saucedemo.com");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await page.waitForLoadState('networkidle');//waiting for the page to load completely
    await page.locator(".inventory_item_name").first().waitFor();//waiting for the first item to be visible
    const titles = await page.locator(".inventory_item_name").allTextContents();
    console.log(titles);
    await test.expect(titles.length).toBe(6);//asserting that there are 6 items in the inventory    
    const prodcuctName = "Sauce Labs Backpack";
    const count = await page.locator(".inventory_item_name").count();
    for(let i=0;i<count;i++){
        if(await page.locator(".inventory_item_name").nth(i).textContent()===prodcuctName){
            await page.locator(".inventory_item").nth(i).locator("text=Add to cart").click();
            break;
        }
    }
    await page.locator(".shopping_cart_link").click();
    await page.locator(".inventory_item_name").waitFor();//waiting for the item name to be visible in the cart
    const bool= await page.locator(".inventory_item_name").isVisible();
    console.log(`Is the product added to cart: ${bool}`);
    test.expect(bool).toBeTruthy();//assertion to check if the product is added to cart
    await page.locator("#checkout").click();
    await page.locator("#first-name").fill("Margaret");
    await page.locator("#last-name").fill("James");
    await page.locator("#postal-code").fill("92500");
    await page.locator("#continue").click();
    await page.locator(".summary_info").waitFor();//waiting for the summary info to be visible
    const itemTotal=await page.locator(".summary_subtotal_label").textContent();
    console.log(itemTotal);
    test.expect(itemTotal).toContain("Item total: $29.99");//assertion to check if the item total is correct
    await page.locator("#finish").click();
    test.expect(await page.locator(".complete-header")).toHaveText("Thank you for your order!");//assertion to check if the order is completed
//await page.pause();//pausing the test execution to see the browser state
});