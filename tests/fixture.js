const base = require('@playwright/test');
const { request } = require('@playwright/test');
const {apiUtils} = require('./util.js')
const loginDetail = {userEmail: "test6991@gmail.com", userPassword: "Humana@9"}
const payloadDetail = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

exports.customtest = base.test.extend({
    authenticatePage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage()
        await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
        await page.getByRole('textbox', { name: 'email@example.com' }).fill('test6991@gmail.com');
        await page.getByRole('textbox', { name: 'email@example.com' }).press('Tab');
        await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Humana@9');
        await page.locator('#login').click()
        await page.waitForLoadState('networkidle');
        await use(page)
    },

    createOrder : async({}, use) =>{
        const apiContext = await request.newContext()
        const apiHelper = new apiUtils (apiContext, loginDetail)
        const response =await apiHelper.createProduct(payloadDetail)
        await use(response)
    }
})