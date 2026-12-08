import {test} from "@playwright/test"
import loginPage from "../pages/loginPage"
import dotenv from "dotenv"

dotenv.config({override:true});
// import data from "../testdata/login.json"
test("login+pom",async({page})=>{
await page.goto(process.env.URL!)
let loginpage=new loginPage(page)
await loginpage.username.fill(process.env.USERNAME!)
await loginpage.password.fill(process.env.PASSWORD!)
await loginpage.loginbutton.click()
})
//npm install dotenv

// test("login+pommethod",async({page})=>{
// let loginpage=new loginPage(page)
// await loginpage.loginmethod("https://practicetestautomation.com/practice-test-login/","student","Password123")
// })
// test.only("login+pommethod+ddt",async({page})=>{
// let loginpage=new loginPage(page)
// let Url=data.url
// let Username=data.username
// let Password=data.password
// await loginpage.loginmethod(Url,Username,Password)
// })
