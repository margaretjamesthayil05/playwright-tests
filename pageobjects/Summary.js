class Summary{
    constructor(page){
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
module.exports=Summary;