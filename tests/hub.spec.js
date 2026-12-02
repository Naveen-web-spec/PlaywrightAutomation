const {test, expect} = require('@playwright/test');
const loginDetail = {username: 'HubAdministrator', password: 'slchub_password'};

let accessToken;
let authenticatedContext;
let webcontext;

// const bearerHeaders = () => ({
//   Authorization: `Bearer ${accessToken}`,
// });
test.describe.configure({mode:'parallel'})
test.beforeAll(async ({browser}) => {
  const context = await browser.newContext();
  const page = await context.newPage()
  // authenticatedContext = await browser.newContext();
  // const page = await authenticatedContext.newPage();
  // const tokenResponsePromise = page.waitForResponse(response =>
  //   response.url().includes('/protocol/openid-connect/token') &&
  //   response.request().method() === 'POST'
  // );

  await page.goto('http://localhost:9090/ui');
  await page.locator('[test-id ="logon-username"]').last().fill('HubAdministrator');
  await page.locator('[test-id="logon-password"]').last().fill('a');
  await page.getByText('Log in').last().click();
  await page.waitForLoadState('networkidle');
  const storageState = await context.storageState();
  webcontext = await browser.newContext({storageState});
  await context.close();

  // const tokenResponse = await tokenResponsePromise;
  // expect(tokenResponse.ok()).toBeTruthy();

  // const tokenBody = await tokenResponse.json();
  // accessToken = tokenBody.access_token;
  // expect(accessToken).toBeTruthy();
});

test.afterAll(async () => {
  await webcontext?.close();
});

test('Login and capture access token', async () => {
  const page = await webcontext.newPage()
  //const page = await authenticatedContext.newPage();
  await page.goto('http://localhost:9090/ui');
  await expect(page.getByText('Enterprise').first()).toBeVisible();
});

test('something', async ()=>{

})

test.describe.serial('Login and session tests', () => {
test('Login and session', async () => {
  //expect(accessToken).toBeTruthy();
  const page = await webcontext.newPage()
  //const page = await authenticatedContext.newPage();
  await page.goto('http://localhost:9090/ui');
  await expect(page.getByText('Invocation').first()).toBeVisible();
  await page.pause()
  }),

test('new', async ({page})=>{
await page.pause()
})

})
