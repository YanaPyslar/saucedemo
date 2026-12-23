import { test, expect } from '@playwright/test';   // import tools

test('has title', async ({ page }) => {            // test case
  await page.goto('https://playwright.dev/');      // navigate to URL

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);    // Assert it's visible
});

test('get started link', async ({ page }) => {      // test case
  await page.goto('https://playwright.dev/');       // navigate to URL

  // Click the get started link.
  await page.getByRole('link', 
    { name: 'Get started' }).click();               // click on the link

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', 
    { name: 'Installation' })).toBeVisible();      // Assert it's visible
});                                                   
