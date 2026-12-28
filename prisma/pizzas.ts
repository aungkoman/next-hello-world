import type { Dish } from "./demo";

// Pages 5–10 list one small pan pizza and five crusts each for medium and large.
function pizzaPrices(
  pan: [number, number, number],
  thin: [number, number],
  bites: [number, number],
  extreme: [number, number],
) {
  return [
    { size: "Small", crust: "Pan Crust", price: pan[0] },
    ...["Medium", "Large"].flatMap((size, index) => [
      { size, crust: "Pan Crust", price: pan[index + 1] },
      { size, crust: "Thin Crust", price: thin[index] },
      { size, crust: "Extra Cheesy Sausage Bites", price: bites[index] },
      { size, crust: "Extreme Cheese Crust", price: extreme[index] },
      { size, crust: "Extreme Sausage & Cheese Crust", price: extreme[index] },
    ]),
  ];
}

const classic = pizzaPrices([16900, 30900, 42900], [28900, 40900], [50900, 66900], [44900, 62900]);
const signature = pizzaPrices([18900, 32900, 47900], [30900, 44900], [52900, 68900], [46900, 64900]);
const deluxe = pizzaPrices([20900, 36900, 51900], [32900, 46900], [54900, 70900], [48900, 66900]);
// The confirmed medium Sausage Bites price for Seafood Deluxe corrects a misprint on page 9.
const seafood = pizzaPrices([21900, 38900, 53900], [34900, 49900], [56900, 74900], [52900, 72900]);

export const pizzas: Dish[] = [
  {
    slug: "double-cheese",
    name: "Double Cheese",
    nameMy: "ချိစ်နှစ်ဆ ပီဇာ",
    description: "A double layer of melted cheese baked until golden.",
    descriptionMy: "ချိစ်နှစ်ဆအုပ်ပြီး ရွှေဝါရောင်သန်းအောင် ဖုတ်ထားတဲ့ ပီဇာ။",
    price: classic,
  },
  {
    slug: "veggie",
    name: "Veggie",
    nameMy: "ဟင်းသီးဟင်းရွက် ပီဇာ",
    description: "Mushrooms, sweet corn and bell peppers with melted cheese.",
    descriptionMy: "မှို၊ ပြောင်းဖူး၊ ငရုတ်ပွနဲ့ ချိစ်ပါတဲ့ ပီဇာ။",
    price: classic,
  },
  {
    slug: "chicken-caldo",
    name: "Chicken Caldo",
    nameMy: "ချစ်ကင် ကယ်လ်ဒို ပီဇာ",
    description: "Chicken with pineapple and sliced red and green chillies.",
    descriptionMy: "ကြက်သား၊ နာနတ်သီးနဲ့ ငရုတ်သီးနီ၊ ငရုတ်သီးစိမ်းကွင်းလေးတွေ ပါတဲ့ ပီဇာ။",
    price: classic,
    spicy: true,
  },
  {
    slug: "ham-crab-sticks",
    name: "Ham & Crab Sticks",
    nameMy: "ဝက်ပေါင်ခြောက်နဲ့ ဂဏန်းချောင်း ပီဇာ",
    description: "Ham, crab sticks and pineapple under melted cheese.",
    descriptionMy: "ဝက်ပေါင်ခြောက်၊ ဂဏန်းချောင်းနဲ့ နာနတ်သီးပေါ်မှာ ချိစ်အုပ်ထားတဲ့ ပီဇာ။",
    price: signature,
  },
  {
    slug: "hawaiian",
    name: "Hawaiian",
    nameMy: "ဟာဝိုင်ယန် ပီဇာ",
    description: "Sweet pineapple and savoury ham on a golden crust.",
    descriptionMy: "နာနတ်သီးအချိုနဲ့ ဝက်ပေါင်ခြောက်ပါတဲ့ ပီဇာ။",
    price: signature,
    bestSeller: true,
  },
  {
    slug: "bbq-chicken-deluxe",
    name: "BBQ Chicken Deluxe",
    nameMy: "ဘာဘီကျူး ကြက်သား ဒီလပ်စ် ပီဇာ",
    description: "Barbecue chicken with onion and colourful bell peppers.",
    descriptionMy: "ဘာဘီကျူးကြက်သား၊ ကြက်သွန်နီနဲ့ ငရုတ်ပွရောင်စုံပါတဲ့ ပီဇာ။",
    price: signature,
  },
  {
    slug: "chicken-trio",
    name: "Chicken Trio",
    nameMy: "ကြက်သားသုံးမျိုး ပီဇာ",
    description: "Three chicken toppings with mushrooms and sliced chillies.",
    descriptionMy: "ကြက်သားသုံးမျိုး၊ မှိုနဲ့ ငရုတ်သီးကွင်းလေးတွေ ပါတဲ့ ပီဇာ။",
    price: signature,
  },
  {
    slug: "double-pepperoni",
    name: "Double Pepperoni",
    nameMy: "ပက်ပရိုနီနှစ်ဆ ပီဇာ",
    description: "Double pepperoni baked over a layer of melted cheese.",
    descriptionMy: "ချိစ်ပေါ်မှာ ပက်ပရိုနီနှစ်ဆတင်ပြီး ဖုတ်ထားတဲ့ ပီဇာ။",
    price: signature,
    bestSeller: true,
  },
  {
    slug: "ham-mushroom",
    name: "Ham & Mushroom",
    nameMy: "ဝက်ပေါင်ခြောက်နဲ့ မှို ပီဇာ",
    description: "Slices of ham and mushrooms baked with cheese.",
    descriptionMy: "ဝက်ပေါင်ခြောက်နဲ့ မှိုကို ချိစ်အုပ်ပြီး ဖုတ်ထားတဲ့ ပီဇာ။",
    price: signature,
  },
  {
    slug: "aloha",
    name: "Aloha",
    nameMy: "အလိုဟာ ပီဇာ",
    description: "Sliced sausage, ham and juicy pineapple.",
    descriptionMy: "အသားချောင်း၊ ဝက်ပေါင်ခြောက်နဲ့ နာနတ်သီးပါတဲ့ ပီဇာ။",
    price: deluxe,
  },
  {
    slug: "meat-deluxe",
    name: "Meat Deluxe",
    nameMy: "အသားစုံ ဒီလပ်စ် ပီဇာ",
    description: "A mix of pepperoni, sausage and ham with melted cheese.",
    descriptionMy: "ပက်ပရိုနီ၊ အသားချောင်းနဲ့ ဝက်ပေါင်ခြောက်ကို ချိစ်အုပ်ထားတဲ့ ပီဇာ။",
    price: deluxe,
  },
  {
    slug: "bbq-pork-deluxe",
    name: "BBQ Pork Deluxe",
    nameMy: "ဘာဘီကျူး ဝက်သား ဒီလပ်စ် ပီဇာ",
    description: "Barbecue pork with sliced sausage, onion and bell peppers.",
    descriptionMy: "ဘာဘီကျူးဝက်သား၊ အသားချောင်း၊ ကြက်သွန်နီနဲ့ ငရုတ်ပွပါတဲ့ ပီဇာ။",
    price: deluxe,
  },
  {
    slug: "super-deluxe",
    name: "Super Deluxe",
    nameMy: "စူပါ ဒီလပ်စ် ပီဇာ",
    description: "Mixed meats, mushrooms, pineapple and green peppers.",
    descriptionMy: "အသားစုံ၊ မှို၊ နာနတ်သီးနဲ့ ငရုတ်ပွစိမ်းပါတဲ့ ပီဇာ။",
    price: deluxe,
  },
  {
    slug: "seafood-deluxe",
    name: "Seafood Deluxe",
    nameMy: "ပင်လယ်စာ ဒီလပ်စ် ပီဇာ",
    description: "Shrimp, mussels and crab sticks with green peppers.",
    descriptionMy: "ပုစွန်၊ ဂုံး၊ ဂဏန်းချောင်းနဲ့ ငရုတ်ပွစိမ်းပါတဲ့ ပီဇာ။",
    price: seafood,
    banner: "seafood-deluxe-banner",
  },
  {
    slug: "shrimp-cocktail",
    name: "Shrimp Cocktail",
    nameMy: "ပုစွန် ကော့တေး ပီဇာ",
    description: "Shrimp with mushrooms, pineapple and cheese.",
    descriptionMy: "ပုစွန်၊ မှို၊ နာနတ်သီးနဲ့ ချိစ်ပါတဲ့ ပီဇာ။",
    price: seafood,
  },
  {
    slug: "seafood-cocktail",
    name: "Seafood Cocktail",
    nameMy: "ပင်လယ်စာ ကော့တေး ပီဇာ",
    description: "Shrimp and crab sticks with sweet pineapple.",
    descriptionMy: "ပုစွန်၊ ဂဏန်းချောင်းနဲ့ နာနတ်သီးအချိုပါတဲ့ ပီဇာ။",
    price: seafood,
  },
  {
    slug: "tropical-seafood",
    name: "Tropical Seafood",
    nameMy: "ထရော်ပီကယ် ပင်လယ်စာ ပီဇာ",
    description: "Mixed seafood, mushrooms and pineapple on a cheesy base.",
    descriptionMy: "ပင်လယ်စာစုံ၊ မှို၊ နာနတ်သီးနဲ့ ချိစ်ပါတဲ့ ပီဇာ။",
    price: seafood,
  },
];
