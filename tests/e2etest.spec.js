const {test, expect, request} = require('@playwright/test');
const {customtest} =require('./fixture.js');
const loginDetail = {userEmail: "test6991@gmail.com", userPassword: "Humana@9"}
const payloadDetail = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token;
let orderid;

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

test('End to end test with product selection', async ({page})=>{
  await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, token)
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  // await page.getByRole('textbox', { name: 'email@example.com' }).fill('test6991@gmail.com');
  // await page.getByRole('textbox', { name: 'email@example.com' }).press('Tab');
  // await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Humana@9');
  // await page .locator('#login').click()

  await page.locator('.card-body b').first().waitFor()
  // const productName =  page.locator('.card-body b')
  // const productCount = await productName.count()
  // console.log(await productName.allTextContents() , productCount)
  // for(let i=0 ; i<productCount ; ++i)
  //   if(await productName.nth(i).textContent() == "ADIDAS ORIGINAL")
  //   {
  //       await page.locator("text= Add To Cart").nth(i).click();
  //       break;
  //   }
  // await page.locator('[routerlink *= "/dashboard/cart"]').click()
  // //Playwright include a number of CSS pseudo-classes to match elements by their text content.:has-text() matches any element containing specified text somewhere inside, possibly in a child or a descendant element.
  // await page.locator("button:has-text('Buy Now')").click()
  // await page.getByPlaceholder("Select Country").pressSequentially('ind')
  // await page.locator('.user__address button').first().waitFor()
  // const addrress =  page.locator('.user__address button')
  // const countdown = await addrress.count()
  // console.log(await addrress.allTextContents());
  // for (let i=0 ; i<countdown ; ++i)
  // {
  //   if (await addrress.nth(i).textContent() === ' India')
  //   {
  //     await addrress.nth(i).click()
  //     break;
  //   }
  // }
  // await page.locator('.action__submit').click()
  // await page.locator('.em-spacer-1 .ng-star-inserted').waitFor()
  // const id = (await page.locator('.em-spacer-1 .ng-star-inserted').textContent())
  // .replace(/\|/g, '')
  // .trim()
  await page.getByRole('button', {name: '  ORDERS'}).click()
  await expect(page.getByText(orderid)).toBeVisible()
  const roleButton = await page.getByRole('button', {name: 'View'}).count()
  for(let i=0 ; i < roleButton ; ++i)
  {
    console.log(await page.locator('.ng-star-inserted [scope="row"]').nth(i).textContent())
      if(await page.locator('.ng-star-inserted [scope="row"]').nth(i).textContent()===orderid)
          {
          await page.getByRole('button', {name: 'View'}).nth(i).click()
          break;
          }
}

})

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

test.skip('Screen shot and comparision', async ({page})=>{
  await page.goto("https:google.com")
  await page.screenshot({path: 'googlescreen.png'})
  expect( await page.screenshot()).toMatchSnapshot({path: 'googlescreen.png'})
})