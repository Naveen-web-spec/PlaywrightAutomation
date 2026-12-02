const { test, expect, request } = require('@playwright/test');
const { json } = require('node:stream/consumers');
const { apiUtils } = require('./util.js')
const loginDetail = { userEmail: "test6991@gmail.com", userPassword: "Humana@9" }
const payloadDetail = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
let webcontext;
const loginhelper = new apiUtils()

//Practice
const SIX_EVENTS_RESPONSE = {
    data: [
        { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
        { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
        { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
        { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
        { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
        { id: 6, title: 'AI & ML Expo', category: 'Conference', eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
    ],
    pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};

test("mock api practice", async ({ page }) => {

    await page.route('**/api/events**',
        async route => {
            const body = JSON.stringify(SIX_EVENTS_RESPONSE)
            const response = await page.request.fetch(route.request())
            route.fulfill({
                body,
                response,
                status: 200
            })

        })
    const responsePromise = page.waitForResponse('**/api/events**')

    await loginhelper.loginAndGoToEvents(page)
    const response = await responsePromise;
    const jsondata = await response.json()
    console.log('Received response:', await response.json());
    await expect(page.locator('#event-card').first()).toBeVisible()
    expect(jsondata.pagination.total).toBe(6)
    await page.getByRole('link', { name: 'View all →' }).click()
    await expect(page.locator("span:has-text('sandbox holds up to ')")).toBeVisible()
    //button:has-text('View')

})

const FOUR_EVENTS_RESPONSE = {
    data: [
        { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
        { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
        { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
        { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    ],
    pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};

test('mock with 4', async ({ page }) => {
    await page.route('**/api/events**',
        async route => {
            const body = JSON.stringify(FOUR_EVENTS_RESPONSE)
            const response = await page.request.fetch(route.request())
            route.fulfill({
                body,
                status: 200,
                response
            })
        }
    )
    loginhelper.loginAndGoToEvents(page)
    const responsePromise = await page.waitForResponse('**/api/events**')
    const response = responsePromise;
    const jsondata = await response.json()
    console.log('Received response:', await response.json());
    await expect(page.locator('#event-card').first()).toBeVisible()
    expect(jsondata.pagination.total).toBe(4)
    await page.pause()
    await page.getByRole('link', { name: 'View all →' }).click()
    await expect(page.locator("span:has-text('sandbox holds up to ')")).not.toBeVisible()

})