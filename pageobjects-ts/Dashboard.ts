import { Locator, Page } from "@playwright/test";

export class Dashboard{
    page:Page;
    productText:Locator;
    product:Locator;
    cart:Locator;
    constructor(page:Page){
        this.page = page;
        this.productText = page.locator(".inventory_item_name");
        this.product = page.locator(".inventory_item");
        this.cart = page.locator(".shopping_cart_link");
    }
    async selectProduct(productName:string){
        await this.page.waitForLoadState('networkidle');//waiting for the page to load completely
        await  this.productText.first().waitFor();//waiting for the first item to be visible
        const allTitles = await this.productText.allTextContents();
        console.log(allTitles);
        //await test.expect(allTitles.length).toBe(6);//asserting that there are 6 items in the inventory    
        //const prodcuctName = "Sauce Labs Backpack";
        const count = await this.productText.count();
        for(let i=0;i<count;i++){
            if(await this.productText.nth(i).textContent()===productName){
                await this.product.nth(i).locator("text=Add to cart").click();
                break;
            }
        }
    }
    async moveToCart(){
        await this.cart.click();
    }
}
//module.exports=Dashboard;