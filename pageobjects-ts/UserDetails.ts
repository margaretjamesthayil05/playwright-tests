import { Locator, Page } from "@playwright/test";

export class UserDetails{
    page:Page;
    firstName:Locator
    lastName:Locator;
    postalCode:Locator
    continue:Locator;
    constructor(page:Page){
        this.page=page;
        this.firstName=page.locator("#first-name");
        this.lastName=page.locator("#last-name");
        this.postalCode =page.locator("#postal-code");
        this.continue=page.locator("#continue");
    }
    async enterDetails(firstName:string,lastName:string,postalCode:string){
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    }
    async clickContinue(){
         await this.continue.click();
    }
}
//module.exports=UserDetails;