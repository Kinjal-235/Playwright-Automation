const {test, expect} = require ('@playwright/test')

test('My first test', async ({page}) => {

    await page.goto('http://google.com')
    await expect(page).toHaveTitle('Google')
})