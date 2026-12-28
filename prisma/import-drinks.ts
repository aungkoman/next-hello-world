import { prisma } from "../lib/db";
import { seedDrinks } from "./drinks";

async function main() {
  await prisma.$transaction(async (tx) => {
    await seedDrinks(tx);
    // Keep the original sample drinks available as drafts for reference.
    await tx.product.updateMany({
      where: {
        category: { name: "Beverages" },
        OR: [
          { slug: "lemonade", name: "Fresh Lemonade", price: 3500, image: "/food/lemonade.jpg" },
          { slug: "iced-tea", name: "Iced Tea", price: 2900, image: "/food/iced-tea.jpg" },
        ],
      },
      data: { published: false },
    });
  });
  console.log("Imported pages 11–12 into the menu.");
}
main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
