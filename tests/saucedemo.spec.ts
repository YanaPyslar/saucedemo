import { test, expect } from '@playwright/test';

const txt_login = "Login";
const txt_username = "Username";
const txt_password = "Password";
const txt_add_to_cart = "Add to cart";
const locator_cart_badge = ".shopping_cart_badge";
const locator_button = "button";
const locator_alert = "alert";

type Credentials =
  {
    email: string;
    password: string;
  }

export const validUser: Credentials = {
  email: "standard_user",
  password: "secret_sauce"
};

export const invalidUser: Credentials = {
  email: "invalid_user",
  password: "invalid_password"
};

test.describe("SauceDemo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(txt_username).fill(validUser.email);
    await page.getByPlaceholder(txt_password).fill(validUser.password);
    await page.getByRole(locator_button, { name: txt_login }).click();
  });

  test.only("Useris logged in", async ({ page }) => {
    await expect(page).toHaveURL(/inventory/);
  });

  test("Verify the cart badge shows “1”", async ({ page }) => {
    await page.getByRole(locator_button, { name: txt_add_to_cart }).nth(0).click();
    await expect(
      page.locator(locator_cart_badge),
      "Cart badge should show 1 after adding a product"
    ).toHaveText("1");
  });

  test("Verify the cart badge is not visible after removing a product", async ({ page }) => {
    await page.getByRole(locator_button, { name: txt_add_to_cart }).nth(0).click();
    await expect(
      page.locator(locator_cart_badge),
      "Cart badge should show 1 after adding a product"
    ).toHaveText("1");
    await page.getByRole(locator_button, { name: "Remove" }).nth(0).click();
    await expect(
      page.locator(locator_cart_badge),
      "Cart badge should not be visible after removing product"
    ).not.toBeVisible();
  });
});

test.describe("Invalid credentials", () => {
  test("shows error for invalid credentials", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(txt_username).fill(invalidUser.email);
    await page.getByPlaceholder(txt_password).fill(invalidUser.password);
    await page.getByRole(locator_button, { name: txt_login }).click();
    await expect(page.getByRole(locator_alert), "Error should appear for wrong credentials")
      .toBeVisible();
  });

  test("Error is not visible when nothing is entered in login fields", async ({ page }) => {
    await page.goto("/");
    await page.getByRole(locator_button, { name: txt_login }).click();
    await expect(page.getByRole(locator_alert), "Error is visible when nothing is entered in login fields")
      .toBeVisible();
  });

  test("Error appears when invalid only username is entered", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(txt_username).fill(invalidUser.email);
    await page.getByRole(locator_button, { name: txt_login }).click();
    await expect(
      page.getByRole(locator_alert), "Error appears when invalid only username is entered")
      .toBeVisible();
  });

  test("Negative login test for locked_out_user", async ({ page }) => {
    await page.goto("/");
    await page.getByPlaceholder(txt_username).fill("locked_out_user");
    await page.getByPlaceholder(txt_password).fill(validUser.password);
    await page.getByRole(locator_button, { name: txt_login }).click();
    await expect(page.getByRole(locator_alert), "Error should appear for wrong credentials")
      .toHaveText("Epic sadface: Sorry, this user has been locked out.");
  });

});