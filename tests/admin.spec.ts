import { expect, test } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { login } from "./helpers";

test("promotion dates are validated and edits change the public price", async ({ page, browser }) => {
  const name = "Fries deal " + randomUUID().slice(0, 6);
  const guest = await browser.newPage();
  await login(page);
  await page.goto("/admin/promotions");
  await page.getByRole("button", { name: "Add promotion" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Title (English)", { exact: true }).fill(name);
  await dialog.getByLabel("Linked item").selectOption({ label: "French Fries (sample)" });
  await dialog.getByLabel("Discount (%)").fill("20");
  await dialog.getByLabel("Starts").fill("2020-01-01T11:00");
  await dialog.getByLabel("Ends").fill("2020-01-01T10:00");
  await dialog.getByRole("button", { name: "Save promotion" }).click();
  await expect(dialog.getByRole("alert")).toContainText("later than the start");
  await dialog.getByLabel("Ends").fill("2099-01-01T11:00");
  await dialog.getByRole("button", { name: "Save promotion" }).click();
  const edit = page.getByRole("button", { name: "Edit " + name });
  await expect(edit).toBeVisible();
  try {
    await guest.goto("/menu/fries");
    const product = guest.getByRole("dialog");
    await expect(product).toContainText(name);
    await expect(product).toContainText("7,920 Ks");

    await edit.click();
    await expect(dialog.getByLabel("Starts")).toHaveValue("2020-01-01T11:00");
    await dialog.getByLabel("Active").uncheck();
    await dialog.getByRole("button", { name: "Save promotion" }).click();
    await expect(dialog).toBeHidden();
    await guest.reload();
    await expect(product).toContainText("9,900 Ks");
    await expect(product).not.toContainText(name);
  } finally {
    await guest.close();
    await page.goto("/admin/promotions");
    page.once("dialog", (prompt) => prompt.accept());
    await page.getByLabel("Delete " + name).click();
    await expect(edit).toHaveCount(0);
  }
});

test("staff can add an image banner and remove it after preview", async ({ page, browser }) => {
  const name = "Weekly feature " + randomUUID().slice(0, 6);
  const guest = await browser.newPage();
  await login(page);
  await page.goto("/admin/banners");
  await page.getByRole("button", { name: "Add banner" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Title (English)", { exact: true }).fill(name);
  await dialog.getByLabel("Linked item").selectOption({ label: "Double Cheese" });
  await dialog.locator("input[type=file]").setInputFiles("public/food/double-cheese.webp");
  await dialog.getByRole("button", { name: "Save banner" }).click();
  const remove = page.getByRole("button", { name: "Delete " + name });
  await expect(remove).toBeVisible();
  try {
    await guest.goto("/menu");
    await guest.getByLabel("Next banner").click();
    await expect(guest.getByRole("heading", { name })).toBeVisible();
    const hero = guest.getByRole("region", { name: "Featured" });
    await expect(hero.getByRole("link")).toHaveAttribute("href", "/menu/double-cheese");
  } finally {
    await guest.close();
    page.once("dialog", (prompt) => prompt.accept());
    await remove.click();
    await expect(remove).toHaveCount(0);
  }
});

test("restaurant settings appear on the public menu", async ({ page }) => {
  const name = "Kitchen " + randomUUID().slice(0, 6);
  await login(page);
  await page.goto("/admin/settings");
  const input = page.getByLabel("Restaurant name");
  const original = await input.inputValue();
  const save = page.getByRole("button", { name: "Save changes" });
  await input.fill(name);
  await save.click();
  await expect(page.getByText("Settings saved")).toBeVisible();
  try {
    await page.goto("/menu");
    await expect(page.getByRole("link", { name, exact: true })).toBeVisible();
  } finally {
    await page.goto("/admin/settings");
    await input.fill(original);
    await save.click();
    await expect(page.getByText("Settings saved")).toBeVisible();
  }
});

test("deleting a draft keeps its banner hidden until staff reactivate it", async ({ page }) => {
  const id = randomUUID().slice(0, 8);
  const name = "Draft " + id;
  const title = "Upcoming " + id;
  await login(page);
  await page.goto("/admin/products/new");
  await page.getByLabel("Name (English)").fill(name);
  await page.getByLabel("Price (MMK)").fill("5000");
  await page.getByText("Save item").click();
  await expect(page).toHaveURL(/\/admin\/products$/);

  await page.goto("/admin/banners");
  await page.getByRole("button", { name: "Add banner" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Title (English)", { exact: true }).fill(title);
  await dialog.getByLabel("Linked item").selectOption({ label: name + " (Draft)" });
  await dialog.locator("input[type=file]").setInputFiles("public/food/double-cheese.webp");
  await dialog.getByRole("button", { name: "Save banner" }).click();
  const banner = page.locator(".adm-list-row").filter({ hasText: title });
  await expect(banner).toContainText("Hidden");
  page.on("dialog", (prompt) => prompt.accept());
  await page.goto("/admin/products");
  await page.getByLabel("Delete " + name).click();
  await expect(page.getByLabel("Delete " + name)).toHaveCount(0);
  try {
    await page.goto("/menu");
    expect(await page.content()).not.toContain(title);
    await page.goto("/admin/banners");
    await expect(banner).toContainText("No link");
    await expect(banner).toContainText("Hidden");
  } finally {
    await page.goto("/admin/banners");
    await page.getByLabel("Delete " + title).click();
    await expect(banner).toHaveCount(0);
  }
});
