import { test, expect } from "@playwright/test"

test('Demo Login Test 1', async ({ page }) => {


    await page.goto('https://demo.applitools.com/')
    //await page.pause()
    await page.locator('[placeholder="Enter your username"]').fill('Kinjal')
    await page.locator('[placeholder="Enter your password"]').fill('`1234')
    await page.waitForSelector('text=Sign in', { timeout: 4000 })
    await page.locator('text=Sign in').click()
})

test.only('Demo Login Test 2', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //await page.pause()
    await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Username').press('Tab');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('span').filter({ hasText: 'firstName Test lastName Test' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
 })  

test('Demo Login Test 3', async ({ page }) => {

//await page.pause()
await page.goto('https://admin-demo.nopcommerce.com/login');
  await page.getByLabel('Email:').click();
  await page.getByLabel('Email:').press('ControlOrMeta+a');
  await page.getByLabel('Email:').fill('admin@yourstore.com');
  await page.getByLabel('Email:').press('Tab');
  await page.getByLabel('Password:').fill('admin');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Logout' }).click();
    })