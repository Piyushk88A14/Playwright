import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test('Locked-out user cannot log in with the correct password', async ({ page }) => {
    // 1. Start from a fresh visit to https://www.saucedemo.com/.
    await page.goto('https://www.saucedemo.com/');
    await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toHaveValue('');
    await expect(page.locator('[data-test="password"]')).toHaveValue('');

    // 2. Enter locked_out_user as Username and secret_sauce as Password, then click Login.
    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('[data-test="error"]')).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.'
    );
  });
});
