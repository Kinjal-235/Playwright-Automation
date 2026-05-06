import {test, expect} from '@playwright/test'

test('Selectors Demo', async({page})=> {
    // usinf object property
    await page.goto('https://www.saucedemo.com/')
    //await page.pause();
    await page.click('id=user-name')
    await page.locator('id=user-name').fill('Edison')
await page.locator('[id="user-name"]').fill('enstine')

// using css selector
// #login-button
await page.locator('#login-button').click()

// using xpath
await page.locator('xpath=//input[@id="user-name"]').fill('faraday')
await page.locator('//input[@id="user-name"]').fill('Ramanunan')
//using text
await page.locator('text=LOGIN').click();
await page.locator('input:has-text("LOGIN")').click()
})