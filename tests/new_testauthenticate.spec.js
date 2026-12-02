// spec: tests/specs/basic-operations-plan.md
// seed: tests/seed.spec.ts
const { test, expect } = require('@playwright/test');

test.describe('Authentication', () => {
  test('Login with Valid Credentials', async ({ page }) => {
    // 1. Navigate to https://rahulshettyacademy.com/client/#/auth/login
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    // 2. Fill the "email@example.com" textbox with the test account email.
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('test6991@gmail.com');

    // 3. Fill the "enter your passsword" textbox with the test account password.
    await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Humana@9');

    // 4. Click the "Login" button.
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');
    await expect(page.getByRole('heading', { name: 'ZARA COAT 3', exact: true })).toBeVisible();
    const navigation = page.getByRole('navigation');
    await expect(navigation.getByRole('button', { name: /HOME/ })).toBeVisible();
    await expect(navigation.getByRole('button', { name: /ORDERS/ })).toBeVisible();
    await expect(navigation.getByRole('button', { name: /Cart/ })).toBeVisible();
    await expect(navigation.getByRole('button', { name: 'Sign Out', exact: true })).toBeVisible();
  });
});
