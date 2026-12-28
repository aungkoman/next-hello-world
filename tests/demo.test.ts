import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { menu } from "../prisma/demo";

test("demo dishes have unique slugs, local photos and valid price options", () => {
  const slugs = new Set<string>();
  for (const { products } of menu) {
    for (const { slug, photo, banner, price } of products) {
      assert.ok(!slugs.has(slug), slug);
      slugs.add(slug);
      for (const file of [photo ?? slug, banner]) {
        if (file) assert.ok(existsSync(`public/food/${file}.webp`), file);
      }
      if (Array.isArray(price)) {
        assert.ok(price.length > 0, slug);
        assert.equal(new Set(price.map(({ size, crust }) => `${size}/${crust}`)).size, price.length, slug);
      }
    }
  }
});

test("the pizza menu offers small pan only and the corrected Seafood Deluxe price", () => {
  const pizzas = menu.find((group) => group.name === "Pizza")!.products;
  assert.equal(pizzas.length, 17);
  for (const { slug, price } of pizzas) {
    assert.ok(Array.isArray(price), slug);
    assert.equal(price.length, 11, slug);
    assert.deepEqual(
      price.filter(({ size }) => size === "Small").map(({ crust }) => crust),
      ["Pan Crust"],
      slug,
    );
  }
  const seafood = pizzas.find((dish) => dish.slug === "seafood-deluxe")!.price;
  assert.ok(Array.isArray(seafood));
  assert.equal(
    seafood.find(({ size, crust }) => size === "Medium" && crust === "Extra Cheesy Sausage Bites")?.price,
    56900,
  );
});
