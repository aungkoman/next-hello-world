import type { Prisma } from "@prisma/client";
import drinks from "../doc/seeders/beverages.json";

export async function seedDrinks(tx: Prisma.TransactionClient) {
  for (const { name, nameMy, sortOrder, products } of drinks.categories) {
    const category = await tx.category.upsert({
      where: { name },
      update: {},
      create: { name, nameMy, sortOrder },
    });
    for (const [sortOrder, item] of products.entries()) {
      const { slug, name, nameMy, price, variants } = item;
      // Rerunning this import must preserve existing entries, including staff edits and sold-out flags.
      await tx.product.upsert({
        where: { slug },
        update: {},
        create: {
          slug,
          name,
          nameMy,
          sortOrder,
          categoryId: category.id,
          published: true,
          description: "",
          descriptionMy: "",
          price: price ?? Math.min(...variants.map((v) => v.price)),
          variants: variants ? { create: variants.map((v) => ({ ...v, crust: "" })) } : undefined,
        },
      });
    }
  }
}
