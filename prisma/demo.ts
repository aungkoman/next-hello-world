import type { Prisma } from "@prisma/client";
import food from "../doc/seeders/demo-food.json";
import { seedDrinks } from "./drinks";
import { seedPrintedMenu } from "./printed-menu";

export async function seedMenu(tx: Prisma.TransactionClient) {
  if (await tx.category.count()) {
    console.log("Skipping sample dishes because categories already exist.");
  } else {
    await seedSampleFood(tx);
  }
  await seedPrintedMenu(tx);
  await seedDrinks(tx);
}

async function seedSampleFood(tx: Prisma.TransactionClient) {
  for (const { products, options, ...data } of food.categories) {
    const category = await tx.category.create({ data });
    for (const [sortOrder, item] of products.entries()) {
      const { bannerImage, promotion, ...product } = item;
      const variants = options?.sizes.flatMap(({ size, extra: sizeCost }) =>
        options.crusts.map(({ crust, extra: crustCost }) => ({
          size,
          crust,
          price: product.price + sizeCost + crustCost,
        })),
      );
      await tx.product.create({
        data: {
          ...product,
          sortOrder,
          categoryId: category.id,
          published: true,
          variants: variants ? { create: variants } : undefined,
          promotion: promotion ? { create: promotion } : undefined,
          banners: bannerImage
            ? {
                create: {
                  title: product.name,
                  titleMy: product.nameMy,
                  subtitle: product.description,
                  subtitleMy: product.descriptionMy,
                  image: bannerImage,
                },
              }
            : undefined,
        },
      });
    }
  }
}
