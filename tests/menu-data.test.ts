import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import test from "node:test";
import drinks from "../doc/seeders/beverages.json";
import samples from "../doc/seeders/demo-food.json";
import food from "../doc/seeders/printed-menu.json";

const dishes = food.categories.flatMap((category) => category.products);

test("each original PNG maps to a menu entry and a public image", () => {
  const sources = [resolve("doc/seeders", drinks.sourceImage)];
  assert.ok(existsSync("public/food/drinks.webp"));
  for (const dish of dishes) {
    if (!dish.sourceImage) continue;
    sources.push(resolve("doc/seeders", dish.sourceImage));
    assert.equal(dish.image, `/food/pizzas/${dish.slug}.webp`);
    assert.ok(dish.image && existsSync(join("public", dish.image)), dish.slug);
  }
  const originals = readdirSync("doc/images")
    .filter((file) => file.endsWith(".png"))
    .map((file) => resolve("doc/images", file));
  assert.deepEqual(sources.sort(), originals.sort());
});

test("printed and sample products have distinct slugs", () => {
  const slugs = new Set<string>();
  for (const data of [drinks, food, samples]) {
    assert.equal(data.currency, "MMK");
    for (const category of data.categories) {
      for (const item of category.products) {
        assert.equal(slugs.has(item.slug), false, item.slug);
        slugs.add(item.slug);
      }
    }
  }
});

test("printed foods use distinct options and the lowest variant as their starting price", () => {
  assert.equal(dishes.length, 35);
  assert.equal(dishes.flatMap((item) => item.variants).length, 195);
  for (const item of dishes) {
    assert.ok(Number.isInteger(item.price) && item.price > 0, item.slug);
    if (!item.variants.length) continue;
    const options = item.variants.map((option) => [option.size, option.crust].join("/"));
    assert.equal(new Set(options).size, options.length, item.slug);
    assert.equal(Math.min(...item.variants.map((option) => option.price)), item.price, item.slug);
  }
});
