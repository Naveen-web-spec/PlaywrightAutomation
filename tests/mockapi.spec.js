const { test, expect, request } = require('@playwright/test');
const { json } = require('node:stream/consumers');
const loginDetail = { userEmail: "test6991@gmail.com", userPassword: "Humana@9" }
const payloadDetail = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
let token;
let orderid;
let webcontext;

test.beforeAll(async () => {
    const apiPost = await request.newContext()
    const apiResponse = await apiPost.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
        data: loginDetail,
    })
    expect(apiResponse.ok()).toBeTruthy()
    const jsonData = await apiResponse.json()
    token = jsonData.token

    const createProductapi = await apiPost.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
        data: payloadDetail,
        headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
        }
    })
    expect(createProductapi.ok()).toBeTruthy()
    const orderresponseJson = await createProductapi.json()
    orderid = orderresponseJson.orders[0]
    console.log(orderid)
})

test('Network intersept and Mock api response ', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token)
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route => {
            const body = JSON.stringify({ data: [], message: "No Orders" })
            const response = await page.request.fetch(route.request())
            route.fulfill({
                response,
                body,
                status: 200,
            })
        }
    )

    await page.locator('.card-body b').first().waitFor()
    await page.getByRole('button', { name: '  ORDERS' }).click()
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')
    await page.pause()
    console.log(await page.locator('.mt-4').textContent())

})

test('Mock api request', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token)
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('.card-body b').first().waitFor()
    await page.getByRole('button', { name: '  ORDERS' }).click()
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        async route => {
            route.continue({
                url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6ac8eab92be7a4bc2b984fd21'
            })
        }
    )
    await page.locator("button:has-text('View')").first().click()
    await page.pause()
    console.log(await page.locator('.blink_me').textContent())

})

