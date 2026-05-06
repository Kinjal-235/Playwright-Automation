import { test, expect, chromium} from '@playwright/test'
test.only('login', async ({page}) => {
    await page.goto('https://www.saucedemo.com/')
   
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sause');
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL('**/inventory.html');
     await page.close()
})
test('homepage', async ({page}) => {
 await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sause');
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL('**/inventory.html');
    // Assert URL redirected correctly
    await expect(page).toHaveURL(/.*inventory\.html/);

    // Assert homepage element visible
    await expect(page.locator('.inventory_list')).toBeVisible();
})