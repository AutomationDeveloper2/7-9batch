import {Page,Locator} from "@playwright/test"
class loginPage{
     page:Page;
     username:Locator;
     password:Locator;
     loginbutton:Locator;
     assertion:Locator;
     constructor(page:Page){
    this.page=page
    this.assertion=page.locator("//div[text()='Swag Labs']")
    this.username= page.locator("#username")
    this.password= page.locator("#password")
    this.loginbutton= page.locator("#submit")
     }
 }
export default loginPage
