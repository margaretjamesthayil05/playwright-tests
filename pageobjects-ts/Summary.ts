import { Locator, Page } from "@playwright/test";

export class Summary{
    page:Page;
    summary:Locator;
    total:Locator
    finish:Locator;
    constructor(page:Page){
        this.page=page;
        this.summary=page.locator(".summary_info");
        this.total=page.locator(".summary_subtotal_label");
        this.finish=page.locator("#finish");
    }
    async getSummary(){
            await this.summary.waitFor();
            const itemTotal=await this.total.textContent();
            console.log(itemTotal);    
    }
    async clickFinish(){
            await this.finish.click();
    }
}
//module.exports=Summary;