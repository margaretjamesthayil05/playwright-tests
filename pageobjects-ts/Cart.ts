import { Locator, Page } from "@playwright/test";

export class Cart{
    page:Page;
    cartItems:Locator;
    checkout:Locator;
    constructor(page:Page){
        this.page=page;
        this.cartItems=page.locator(".inventory_item_name");
        this.checkout=page.locator("#checkout");
    }
    async getChecked(){
        await this.cartItems.waitFor();
        const bool= await this.cartItems.isVisible();
        console.log(`Is the product added to cart: ${bool}`);
    }
    async onCheckout(){
        await this.checkout.click();
    }
}
//module.exports=Cart;