import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";

import { login } from "./helpers";

test("mobile search, pricing, category selection and saved language", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 780 });
  await page.goto("/menu");
  await expect(page.getByText("Best sellers", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(375);
  await page.getByRole("button", { name: "Pizza", exact: true }).click();
  await expect(page.getByRole("link", { name: "BBQ Chicken Wings" })).toHaveCount(0);
  await page.getByRole("searchbox").fill("pepperoni");
  await page.getByRole("link", { name: "Double Pepperoni", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.locator("tbody tr")).toHaveCount(11);
  await expect(dialog.getByRole("row", { name: "Small Pan" })).toContainText("18,900 Ks");
  await expect(dialog.getByRole("row", { name: "Large Extra Cheesy Sausage Bites" })).toContainText(
    "68,900 Ks",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);

  await page.goto("/menu/bbq-chicken-wings");
  await expect(dialog.locator("tbody td")).toHaveText([
    "4 pcs",
    "14,900 Ks",
    "6 pcs",
    "19,900 Ks",
    "10 pcs",
    "33,900 Ks",
  ]);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await page.getByLabel("Language").selectOption("my");
  await page.reload();
  await expect(page.getByRole("button", { name: "ပီဇာ", exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(375);
  await page.goto("/menu/carbonara");
  await expect(dialog).toContainText("28,900 ကျပ်");
  await expect(dialog.locator("del")).toHaveCount(0);
  expect((await page.goto("/menu/missing-item"))?.status()).toBe(404);
});

test("staff authentication and QR downloads", async ({ page }) => {
  await page.goto("/admin/products");
  await expect(page).toHaveURL(/\/admin\/login/);
  const protectedQR = await page.request.get("/admin/qr-codes/download?format=png", { maxRedirects: 0 });
  expect(protectedQR.status()).toBe(307);
  await page.getByLabel("Email").fill(process.env.ADMIN_EMAIL!);
  await page.getByLabel("Password").fill("wrong");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("Sign in failed");
  await login(page);
  await page.goto("/admin/qr-codes");
  await expect(page.getByText("http://localhost:3000/menu", { exact: true })).toBeVisible();
  for (const format of ["png", "svg"]) {
    const result = await page.request.get("/admin/qr-codes/download?format=" + format);
    expect(result.status()).toBe(200);
    expect(result.headers()["content-disposition"]).toContain("menu." + format);
  }
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("category, draft, photo, variants, publish, sell out and delete", async ({ page, browser }) => {
  const guest = await browser.newPage();
  const id = randomUUID().slice(0, 6);
  const category = "Specials " + id;
  const name = "Test slice " + id;
  await login(page);
  await page.goto("/admin/categories");
  await page.getByText("Add category", { exact: true }).first().click();
  await page.getByLabel("Name (English)").fill(category);
  await page.getByText("Save category").click();
  await expect(page.getByRole("button", { name: "Edit " + category })).toBeVisible();

  await page.goto("/admin/products/new");
  await page.getByLabel("Name (English)").fill(name);
  await page.getByRole("combobox", { name: "Category" }).selectOption({ label: category });
  await page.getByLabel("Price (MMK)").fill("7400");
  await page.locator("input[type=file]").setInputFiles("public/food/double-cheese.webp");
  await page.getByText("Save item").click();
  await expect(page).toHaveURL(/\/admin\/products$/);
  await guest.goto("/menu");
  await expect(guest.getByText(name)).toHaveCount(0);
  await page.getByLabel("Edit " + name).click();
  await page.getByText("Add size or crust option").click();
  await page.getByLabel("Size", { exact: true }).fill("Regular");
  await page.getByLabel("Crust", { exact: true }).fill("Pan");
  await page.getByLabel("Price (MMK)").fill("8200");
  await page.getByLabel("Published").check();
  await page.getByText("Save item").click();
  await expect(page).toHaveURL(/\/admin\/products$/);
  await guest.reload();
  const card = guest.getByRole("link", { name });
  await expect(card).toContainText("8,200 Ks");
  await card.scrollIntoViewIfNeeded();
  await expect
    .poll(() => card.locator("img").evaluate((img) => (img as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await page.getByLabel("Mark " + name + " sold out").click();
  await expect(page.getByLabel("Mark " + name + " available")).toBeVisible();
  await guest.reload();
  await expect(card).toContainText("Sold out");
  page.on("dialog", (d) => d.accept());
  await page.getByLabel("Delete " + name).click();
  await expect(page.getByLabel("Delete " + name)).toHaveCount(0);
  await page.goto("/admin/categories");
  await page.getByLabel("Delete " + category).click();
  await expect(page.getByLabel("Delete " + category)).toHaveCount(0);
  await guest.reload();
  await expect(card).toHaveCount(0);
  await guest.close();
});

test("editors cannot manage accounts, and deleting an account revokes the session", async ({
  page,
  browser,
}) => {
  const editor = await browser.newPage();
  const name = "Editor " + randomUUID().slice(0, 6);
  const email = randomUUID() + "@example.com";
  const password = randomUUID();
  await login(page);
  await page.goto("/admin/users");
  await page.getByRole("button", { name: "Add user" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Name").fill(name);
  await dialog.getByLabel("Email").fill(email);
  await dialog.getByLabel("Password").fill(password);
  await dialog.getByText("Save user").click();
  await expect(page.getByLabel("Delete " + name)).toBeVisible();
  await login(editor, email, password);
  for (const path of ["users", "settings"]) {
    await editor.goto("/admin/" + path);
    await expect(editor).toHaveURL(/\/admin$/);
  }
  page.on("dialog", (d) => d.accept());
  await page.getByLabel("Delete " + name).click();
  await expect(page.getByLabel("Delete " + name)).toHaveCount(0);
  await editor.goto("/admin/products");
  await expect(editor).toHaveURL(/\/admin\/login/);
  await editor.close();
});
