import type { Prisma } from "@prisma/client";

// The Pizza Company Myanmar, pages 11–12. Size labels are localized in app/menu/language.ts.
const sodas = [
  { size: "Regular", crust: "", price: 3500 },
  { size: "Pitcher", crust: "", price: 12900 },
];
type Drink = [slug: string, name: string, nameMy: string, price: number | typeof sodas];
const drinks: [name: string, nameMy: string, products: Drink[]][] = [
  [
    "Beverages",
    "အဖျော်ယမကာ",
    [
      ["kiwi-sparkle", "Kiwi Sparkle", "ကီဝီဆိုဒါ", 7500],
      ["sparkling-green-apple", "Sparkling Green Apple", "ပန်းသီးစိမ်းဆိုဒါ", 7500],
      ["grape-soda", "Grape soda", "စပျစ်ဆိုဒါ", 7500],
      ["deep-sea-soda", "Deep Sea Soda", "ဒီပ်စီးဆိုဒါ", 7500],
      ["raspberry-refresher", "Raspberry Refresher", "ရက်စ်ဘယ်ရီဖျော်ရည်", 7500],
      ["iced-lemon-tea", "Iced Lemon Tea", "လီမွန်လက်ဖက်ရည်အေး", 5500],
      ["watermelon-frappe", "Watermelon Frappe", "ဖရဲသီးရေခဲဖျော်", 8500],
      ["lemon-lime-soda", "Lemon Lime Soda", "လီမွန်သံပရာဆိုဒါ", 8500],
    ],
  ],
  [
    "Soft Drinks",
    "အချိုရည်များ",
    [
      ["coke", "Coke", "ကိုကာကိုလာ", sodas],
      ["coke-zero", "Coke Zero", "ကိုကာကိုလာ ဇီးရိုး", 4000],
      ["sprite", "Sprite", "စပရိုက်", sodas],
      ["bottled-water", "Bottled Water", "ရေသန့်ဘူး", 1800],
      ["coke-124l", "Coke 1.24L", "ကိုကာကိုလာ ၁.၂၄ လီတာ", 7500],
    ],
  ],
];

export async function seedDrinks(tx: Prisma.TransactionClient) {
  for (const [order, [name, nameMy, items]] of drinks.entries()) {
    const category = await tx.category.upsert({
      where: { name },
      update: {},
      create: { name, nameMy, sortOrder: 3 + order },
    });
    for (const [sortOrder, [slug, name, nameMy, pricing]] of items.entries()) {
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
          price: typeof pricing === "number" ? pricing : Math.min(...pricing.map((v) => v.price)),
          variants: typeof pricing === "number" ? undefined : { create: pricing },
        },
      });
    }
  }
}
