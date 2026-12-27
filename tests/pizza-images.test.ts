import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import type { Prisma } from "@prisma/client";
import menu from "../doc/seeders/printed-menu.json";
import { seedMenuImages, seedPrintedMenu } from "../prisma/printed-menu";

const pizza = menu.categories.find((group) => group.name === "Pizza")!;
const slugs = pizza.products.map((item) => item.slug);

test("all 17 printed pizzas have matching transparent WebP assets", () => {
  assert.equal(slugs.length, 17);
  assert.equal(new Set(slugs).size, 17);
  assert.deepEqual(
    readdirSync("public/food/pizzas").sort(),
    slugs.map((slug) => slug + ".webp").sort(),
  );
  for (const product of pizza.products) {
    assert.equal(product.image, `/food/pizzas/${product.slug}.webp`);
    const data = readFileSync(`public${product.image}`);
    assert.equal(data.toString("ascii", 0, 4), "RIFF");
    assert.equal(data.toString("ascii", 8, 12), "WEBP");
    assert.equal(data.toString("ascii", 12, 16), "VP8X");
    assert.ok(data[20] & 0x10, product.slug + " must keep alpha");
  }
});

test("image-only import changes only missing photos and old Hawaiian stock photo", async () => {
  const calls: Prisma.ProductUpdateManyArgs[] = [];
  const tx = {
    product: {
      updateMany: async (args: Prisma.ProductUpdateManyArgs) => {
        calls.push(args);
        return { count: 1 };
      },
    },
  } as unknown as Prisma.TransactionClient;
  await seedMenuImages(tx);
  assert.equal(calls.length, 17);
  for (const [i, slug] of slugs.entries()) {
    assert.deepEqual(calls[i].data, { image: `/food/pizzas/${slug}.webp` });
    assert.deepEqual(calls[i].where, {
      slug,
      category: { name: "Pizza" },
      OR: [
        { image: null },
        { image: "" },
        ...(slug === "hawaiian" ? [{ image: "/food/hawaiian.jpg" }] : []),
      ],
    });
  }
});

test("printed menu seeding uses the mapped photos on product creation", async () => {
  const calls: Prisma.ProductUpsertArgs[] = [];
  const tx = {
    category: { upsert: async () => ({ id: 1 }) },
    product: {
      upsert: async (args: Prisma.ProductUpsertArgs) => {
        calls.push(args);
        return { id: calls.length };
      },
      updateMany: async () => ({ count: 0 }),
    },
  } as unknown as Prisma.TransactionClient;
  await seedPrintedMenu(tx);
  assert.equal(calls.length, 35);
  for (const call of calls) {
    const item = menu.categories.flatMap((group) => group.products)
      .find((entry) => entry.slug === call.create.slug);
    assert.ok(item);
    assert.equal(call.create.image, item.image);
    assert.equal(call.create.price, item.price);
    assert.deepEqual(call.update, {});
  }
});
