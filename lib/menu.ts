import type { Product, Promotion, Variant } from "@prisma/client";
import { prisma } from "./db";

export type MenuProduct = Product & {
  variants: Variant[];
  promotion: Pick<Promotion, "id" | "productId" | "percent" | "title" | "titleMy"> | null;
};

const displayOrder = [{ sortOrder: "asc" }, { id: "asc" }] as const;

export async function getMenu() {
  const now = new Date();
  const [settings, groups, banners] = await prisma.$transaction([
    prisma.settings.findUnique({ where: { id: 1 } }),
    prisma.category.findMany({
      where: { products: { some: { published: true } } },
      orderBy: [...displayOrder],
      include: {
        products: {
          where: { published: true },
          orderBy: [...displayOrder],
          include: { variants: { orderBy: { id: "asc" } }, promotion: true },
        },
      },
    }),
    prisma.banner.findMany({
      where: { active: true, OR: [{ productId: null }, { product: { published: true } }] },
      orderBy: [...displayOrder],
    }),
  ]);

  const categories = groups.map(({ products, ...category }) => ({
    ...category,
    products: products.map(({ promotion, ...item }): MenuProduct => {
      if (
        !promotion?.active ||
        (promotion.startsAt && promotion.startsAt > now) ||
        (promotion.endsAt && promotion.endsAt <= now)
      ) {
        return { ...item, promotion: null };
      }
      const { id, productId, title, titleMy, percent } = promotion;
      return { ...item, promotion: { id, productId, title, titleMy, percent } };
    }),
  }));
  return {
    settings: settings ?? { id: 1, name: "The Pizza Company", logo: null },
    categories,
    banners,
  };
}
