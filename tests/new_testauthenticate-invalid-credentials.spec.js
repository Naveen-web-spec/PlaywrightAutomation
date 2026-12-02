// spec: tests/specs/basic-operations-plan.md
// seed: tests/seed.spec.ts
const { test, expect } = require('@playwright/test');

test.describe('Authentication', () => {
  test('Login with Invalid Credentials', async ({ page }) => {
    // 1. Navigate to the login page.
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    // 2. Fill email with the test account email and password with WrongPass@1.
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('test6991@gmail.com');
    await page.getByRole('textbox', { name: 'enter your passsword' }).fill('WrongPass@1');

    // 3. Click the "Login" button.
    await page.getByRole('button', { name: 'Login', exact: true }).click();

    const errorToast = page.getByRole('alert');
    await expect(errorToast).toBeVisible();
    await expect(errorToast).toHaveText('Incorrect email or password.');
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/login');
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  });
});
