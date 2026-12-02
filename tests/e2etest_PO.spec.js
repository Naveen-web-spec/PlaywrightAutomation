const {test, expect, request} = require('@playwright/test');
const {customtest} =require('./fixture.js');
const {POmanager} = require('../pageobjects/POmanager.js')
const dataset =JSON.parse(JSON.stringify (require('./dataset.json')))

const loginDetail = {userEmail: "test6991@gmail.com", userPassword: "Humana@9"}
const payloadDetail = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token;
let orderid;
const url='https://rahulshettyacademy.com/client/#/auth/login'

test.beforeAll(async()=>{
  const apiPost =await request.newContext()
  const apiResponse = await apiPost.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
    data: loginDetail,
  })
  expect(apiResponse.ok()).toBeTruthy()
  const jsonData = await apiResponse.json()
  token=jsonData.token

  const createProductapi = await apiPost.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
    data:payloadDetail,
    headers:{
      'Authorization' : token,
      'Content-Type' : 'application/json'
    }
  })
  expect(createProductapi.ok()).toBeTruthy()
  const orderresponseJson = await createProductapi.json()
  orderid = orderresponseJson.orders[0]
  console.log(orderid)
} )

for (const [index, data] of dataset.entries())
{
test(`End to end test with product selection ${index + 1}: ${data.productAdida}`, async ({page})=>{
//   await page.addInitScript(value => {
//     window.localStorage.setItem('token', value);
//   }, token)
const POmanagerPage =new POmanager(page)
  const loginPage =await POmanagerPage.getloginPage()
  const dashboardPage=await POmanagerPage.getdashboard()
  const addressPage =await POmanagerPage.getaddresspage()
  const orderDetailPage =await POmanagerPage.getorderDetail()
  await loginPage.goTo(url)
  await loginPage.login(data.userName,data.passWord)
  await dashboardPage.productCountandSelection(data.productAdida)
  await dashboardPage.gotocart()
  //Playwright include a number of CSS pseudo-classes to match elements by their text content.:has-text() matches any element containing specified text somewhere inside, possibly in a child or a descendant element.
  await page.locator("button:has-text('Buy Now')").click()
  await addressPage.fillAddress()
  await orderDetailPage.order(orderid)
})
}

test("Java popup and hoverover and frame", async ({page})=>{
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
  await page.locator('#mousehover').hover()
  await page.getByRole('link', {name: 'Reload', exact: true}).click()
  page.once('dialog', dialog => dialog.accept())
  await page.locator('#alertbtn').click()
  const frame= page.frameLocator('#courses-iframe')
  //clicks only the visible element even if there is same element is 2 with one is invisible.
  await frame.locator('li a[href*="lifetime-access"]:visible').click()
})

customtest("use Fixtures", async ({ authenticatePage , createOrder})=>{
  await authenticatePage.goto('https://rahulshettyacademy.com/client/#/dashboard/dash')
  await authenticatePage.locator('.card-body b').first().waitFor()
  console.log(await createOrder.orderid)

})

test('Screen shot and comparision', async ({page})=>{
  await page.goto("https:google.com")
  await page.screenshot({path: 'googlescreen.png'})
  expect( await page.screenshot()).toMatchSnapshot({path: 'googlescreen.png'})
})