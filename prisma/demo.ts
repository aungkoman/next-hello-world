import type { Prisma } from "@prisma/client";

// Illustrative dishes, translations and MMK amounts for local development.
const menu: [string, string, [string, string, string, number, string, string][]][] = [
  [
    "Pizza",
    "ပီဇာ",
    [
      [
        "margherita",
        "Classic Margherita",
        "မာဂရီတာပီဇာ",
        12900,
        "Fresh tomatoes, fragrant basil and bubbling mozzarella.",
        "ခရမ်းချဉ်သီး၊ ပင်စိမ်းရွက်နှင့် မိုဇာရယ်လာချိစ်",
      ],
      [
        "pepperoni",
        "Pepperoni",
        "ပက်ပရိုနီပီဇာ",
        14900,
        "Crispy pepperoni, tomato sauce and melted mozzarella.",
        "ပက်ပရိုနီ၊ ခရမ်းချဉ်သီးဆော့စ်နှင့် မိုဇာရယ်လာချိစ်",
      ],
      [
        "hawaiian",
        "Hawaiian",
        "ဟာဝိုင်ယန်ပီဇာ",
        15900,
        "Sweet pineapple and smoky ham on a golden crust.",
        "နာနတ်သီး၊ ဝက်ပေါင်ခြောက်နှင့် ချိစ်",
      ],
      [
        "supreme",
        "Super Supreme",
        "စူပါဆူပရင်းပီဇာ",
        18900,
        "Bell peppers, mushrooms, sausage and mozzarella.",
        "ငရုတ်ပွ၊ မှို၊ ဝက်အူချောင်းနှင့် မိုဇာရယ်လာချိစ်",
      ],
      [
        "cheese",
        "Four Cheese",
        "ချိစ်လေးမျိုးပီဇာ",
        14900,
        "Mozzarella, cheddar, parmesan and creamy ricotta.",
        "မိုဇာရယ်လာ၊ ချက်ဒါ၊ ပါမီဆန်နှင့် ရီကော့တာချိစ်",
      ],
      [
        "mushroom",
        "Mushroom Melt",
        "မှိုနှင့်ချိစ်ပီဇာ",
        16900,
        "Roasted mushrooms with pepperoni and mozzarella.",
        "မှိုကင်၊ ပက်ပရိုနီနှင့် မိုဇာရယ်လာချိစ်",
      ],
    ],
  ],
  [
    "Pasta",
    "ပါစတာ",
    [
      [
        "carbonara",
        "Spaghetti Carbonara",
        "ကာဗိုနာရာ စပါဂတ်တီ",
        11900,
        "Silky spaghetti with crisp bacon, parmesan and black pepper.",
        "ဘေကွန်၊ ပါမီဆန်ချိစ်နှင့် ငရုတ်ကောင်းပါသော စပါဂတ်တီ",
      ],
      [
        "bolognese",
        "Beef Bolognese",
        "အမဲသား စပါဂတ်တီ",
        12900,
        "Spaghetti tossed in slow-simmered beef and tomato sauce.",
        "အမဲသားနှင့် ခရမ်းချဉ်သီးဆော့စ်ပါသော စပါဂတ်တီ",
      ],
    ],
  ],
  [
    "Appetizers",
    "အမြည်း",
    [
      [
        "wings",
        "Hot Wings",
        "ကြက်တောင်ပံအစပ်",
        8900,
        "Crispy chicken wings glazed with tangy chilli sauce.",
        "ငရုတ်သီးဆော့စ်နှင့် ကြက်တောင်ပံကြော်",
      ],
      [
        "fries",
        "French Fries",
        "အာလူးချောင်းကြော်",
        4500,
        "Golden fries with a pinch of sea salt.",
        "ပင်လယ်ဆားအနည်းငယ်ဖြူးထားသော အာလူးချောင်းကြော်",
      ],
    ],
  ],
  [
    "Beverages",
    "အဖျော်ယမကာ",
    [
      [
        "lemonade",
        "Fresh Lemonade",
        "သံပရာရည်",
        3500,
        "Freshly squeezed lemon juice served over ice.",
        "လတ်ဆတ်သော သံပရာရည်အေး",
      ],
      [
        "iced-tea",
        "Iced Tea",
        "လက်ဖက်ရည်အေး",
        2900,
        "Lightly sweetened black tea with ice.",
        "အချိုပေါ့ လက်ဖက်ရည်အေး",
      ],
    ],
  ],
];

function options(base: number) {
  return ["Small", "Medium", "Large"].flatMap((size, i) =>
    ["Thin", "Pan", "Cheese"].map((crust, j) => ({
      size,
      crust,
      price: base + i * 6500 + [0, 1000, 3000][j],
    })),
  );
}

export async function seedMenu(tx: Prisma.TransactionClient) {
  if (await tx.category.count()) {
    console.log("Skipping sample dishes because categories already exist.");
    return;
  }
  for (const [order, [name, nameMy, products]] of menu.entries()) {
    const category = await tx.category.create({ data: { name, nameMy, sortOrder: order } });
    for (const [sortOrder, [slug, name, nameMy, price, description, descriptionMy]] of products.entries()) {
      await tx.product.create({
        data: {
          name,
          nameMy,
          price,
          description,
          descriptionMy,
          sortOrder,
          slug,
          categoryId: category.id,
          published: true,
          image: "/food/" + slug + ".jpg",
          bestSeller: ["pepperoni", "hawaiian", "carbonara", "wings"].includes(slug),
          isNew: ["hawaiian", "mushroom"].includes(slug),
          spicy: ["pepperoni", "wings"].includes(slug),
          variants: order === 0 ? { create: options(price) } : undefined,
          promotion:
            slug === "carbonara"
              ? { create: { title: "Pasta special", titleMy: "ပါစတာအထူးလျှော့စျေး", percent: 15 } }
              : undefined,
          banners:
            slug === "margherita"
              ? {
                  create: {
                    title: name,
                    titleMy: nameMy,
                    subtitle: description,
                    subtitleMy: descriptionMy,
                    image: "/food/hero.jpg",
                  },
                }
              : undefined,
        },
      });
    }
  }
}
