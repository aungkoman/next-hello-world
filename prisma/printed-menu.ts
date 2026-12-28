import type { Prisma } from "@prisma/client";
import menu from "../doc/seeders/printed-menu.json";

export async function seedPrintedMenu(tx: Prisma.TransactionClient) {
  for (const { name, nameMy, sortOrder, products } of menu.categories) {
    const category = await tx.category.upsert({
      where: { name },
      update: {},
      create: { name, nameMy, sortOrder },
    });
    for (const [sortOrder, item] of products.entries()) {
      // Keep a product's prices together. In particular, older demos may already
      // have a Hawaiian pizza with a different set of crusts and prices.
      await tx.product.upsert({
        where: { slug: item.slug },
        update: {},
        create: {
          slug: item.slug,
          name: item.name,
          nameMy: item.nameMy,
          categoryId: category.id,
          sortOrder,
          price: item.price,
          image: item.image,
          description: "",
          descriptionMy: "",
          published: true,
          spicy: item.slug.includes("thai") || item.slug.includes("chilli"),
          variants: item.variants.length ? { create: item.variants } : undefined,
        },
      });
    }
  }
  await seedMenuImages(tx);
}

// Only fill missing images or replace the old Hawaiian stock photo.
// Staff-provided photos and other product fields remain untouched.
export async function seedMenuImages(tx: Prisma.TransactionClient) {
  for (const { name, products } of menu.categories) {
    for (const item of products) {
      if (!item.image) continue;
      await tx.product.updateMany({
        where: {
          slug: item.slug,
          category: { name },
          OR: [
            { image: null },
            { image: "" },
            ...(item.slug === "hawaiian" ? [{ image: "/food/hawaiian.jpg" }] : []),
          ],
        },
        data: { image: item.image },
      });
    }
  }
}
