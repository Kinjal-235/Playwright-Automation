import { test, expect } from '@playwright/test';
import path from 'path';

test('check all overview links, validate pages, and take screenshots', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/');
  await expect(page).toHaveTitle(/UI Test Automation/);

  const links = page.locator('#overview h3 a');
  const count = await links.count();

  console.log(`Found ${count} links under #overview:`);

  for (let i = 0; i < count; i++) {
    const linkElement = links.nth(i);
    const href = await linkElement.getAttribute('href');
    const linkText = (await linkElement.textContent())?.trim().replace(/\s+/g, '_') || `link_${i + 1}`;

    expect(href).not.toBeNull(); // Ensure href exists

    console.log(`\n[${i + 1}] Navigating to: ${href}`);

    // Click and wait for navigation
    page.setDefaultTimeout(1200000);
    await Promise.all([
      page.waitForNavigation(),
      linkElement.click()
    ]);

    // Validate URL contains expected href
    expect(page.url()).toContain(href!);

    // Take screenshot of the page
    const fileName = `screenshots/${linkText}.png`;
    await page.screenshot({ path: fileName, fullPage: true });
    console.log(`📸 Screenshot saved: ${fileName}`);

    // Go back to homepage
    await page.goBack();
  }
});
