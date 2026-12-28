import type { Prisma, Variant } from "@prisma/client";
import { pizzas } from "./pizzas";
import { appetizers, beverages, pasta, puffs, softDrinks } from "./sides";

export type Dish = {
  slug: string;
  name: string;
  nameMy: string;
  description: string;
  descriptionMy: string;
  price: number | Pick<Variant, "size" | "crust" | "price">[];
  photo?: string;
  banner?: string;
  bestSeller?: boolean;
  spicy?: boolean;
};

export const menu = [
  { name: "Appetizers", nameMy: "အမြည်း", products: appetizers },
  { name: "Jumbo Pizza Puff", nameMy: "ပီဇာပတ်ဖ်အကြီး", products: puffs },
  { name: "Pasta", nameMy: "ပါစတာ", products: pasta },
  { name: "Pizza", nameMy: "ပီဇာ", products: pizzas },
  { name: "Beverages", nameMy: "အဖျော်ယမကာ", products: beverages },
  { name: "Soft Drinks", nameMy: "အချိုရည်", products: softDrinks },
];

export async function seedMenu(tx: Prisma.TransactionClient) {
  if (await tx.category.count()) {
    console.log("Skipping sample dishes because categories already exist.");
  } else {
    await seedSampleFood(tx);
  }
  for (const [order, { name, nameMy, products }] of menu.entries()) {
    const category = await tx.category.create({ data: { name, nameMy, sortOrder: order } });
    for (const [sortOrder, { price, photo, banner, ...dish }] of products.entries()) {
      await tx.product.create({
        data: {
          ...dish,
          categoryId: category.id,
          sortOrder,
          published: true,
          image: `/food/${photo ?? dish.slug}.webp`,
          price: typeof price === "number" ? price : Math.min(...price.map((option) => option.price)),
          variants: Array.isArray(price) ? { createMany: { data: price } } : undefined,
          banners: banner
            ? {
                create: {
                  title: dish.name,
                  titleMy: dish.nameMy,
                  subtitle: dish.description,
                  subtitleMy: dish.descriptionMy,
                  image: `/food/${banner}.webp`,
                },
              }
            : undefined,
        },
      });
    }
  }
}
