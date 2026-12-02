// spec: tests/specs/basic-operations-plan.md
// seed: tests/seed.spec.ts
const { test, expect } = require('@playwright/test');

test.describe('Authentication', () => {
  test('Sign Out', async ({ page }) => {
    // 1. Log in with valid credentials.
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('test6991@gmail.com');
    await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Humana@9');
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/dashboard/dash');

    // 2. Click the "Sign Out" button in the navigation bar.
    await page.getByRole('navigation').getByRole('button', { name: 'Sign Out', exact: true }).click();

    await expect(page).toHaveURL('https://rahulshettyacademy.com/client/#/auth/login');
    await expect(page.getByRole('heading', { name: 'Log in', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  });
});
