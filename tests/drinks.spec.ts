import { expect, test } from "@playwright/test";

test("pages 11–12 list every beverage price, including soft drink sizes", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/menu");
  const item = (name: string) => page.getByRole("link", { name, exact: true });
  await page.getByRole("button", { name: "Beverages", exact: true }).click();
  for (const [name, price] of [
    ["Kiwi Sparkle", "7,500"],
    ["Sparkling Green Apple", "7,500"],
    ["Grape soda", "7,500"],
    ["Deep Sea Soda", "7,500"],
    ["Raspberry Refresher", "7,500"],
    ["Iced Lemon Tea", "5,500"],
    ["Watermelon Frappe", "8,500"],
    ["Lemon Lime Soda", "8,500"],
  ]) {
    await expect(item(name)).toContainText(price + " Ks");
  }
  await expect(item("Iced Tea")).toHaveCount(0);
  await expect(item("Fresh Lemonade")).toHaveCount(0);
  await page.getByRole("button", { name: "Soft Drinks", exact: true }).click();
  for (const name of ["Coke", "Sprite"]) {
    await expect(item(name)).toContainText(/Regular\s*3,500 Ks\s*Pitcher\s*12,900 Ks/);
  }
  await expect(item("Coke Zero")).toContainText("4,000 Ks");
  await expect(item("Bottled Water")).toContainText("1,800 Ks");
  await expect(item("Coke 1.24L")).toContainText("7,500 Ks");
  await page.getByLabel("Language").selectOption("my");
  await item("စပရိုက်").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("တစ်ကရား");
  await expect(dialog).toContainText("12,900 ကျပ်");
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(360);
});
