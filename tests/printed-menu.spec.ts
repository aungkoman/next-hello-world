import { expect, test } from "@playwright/test";

test("a printed pizza shows its supplied photo and all priced crusts on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/menu/double-pepperoni");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Double Pepperoni");
  await expect(dialog).toContainText("18,900 Ks");
  await expect(dialog.locator("tbody tr")).toHaveCount(11);
  const photo = dialog.locator("img");
  await expect(photo).toHaveAttribute("src", /double-pepperoni\.webp/);
  await expect
    .poll(() => photo.evaluate((image) => (image as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(375);
});
