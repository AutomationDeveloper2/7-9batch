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
      async loginmethod(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbutton.click()
     }
 }
 
export default loginPage
