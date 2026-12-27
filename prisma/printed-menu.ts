import type { Prisma } from "@prisma/client";

// Menu pages 1–10, transcribed from the supplied spreads. All prices are whole MMK.
// Missing size/crust combinations are deliberately omitted rather than guessed.
export const printedMenu = [
  {
    "category": "Pizza",
    "categoryMy": "ပီဇာ",
    "items": [
      {
        "slug": "double-cheese",
        "name": "Double Cheese",
        "nameMy": "ချိစ်နှစ်ဆပီဇာ",
        "price": 16900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 16900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 42900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 28900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 40900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 50900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 66900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 44900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 62900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 44900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 62900
          }
        ]
      },
      {
        "slug": "veggie",
        "name": "Veggie",
        "nameMy": "ဟင်းသီးဟင်းရွက်ပီဇာ",
        "price": 16900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 16900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 42900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 28900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 40900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 50900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 66900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 44900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 62900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 44900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 62900
          }
        ]
      },
      {
        "slug": "chicken-caldo",
        "name": "Chicken Caldo",
        "nameMy": "ကြက်သားကယ်လ်ဒိုပီဇာ",
        "price": 16900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 16900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 42900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 28900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 40900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 50900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 66900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 44900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 62900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 44900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 62900
          }
        ]
      },
      {
        "slug": "ham-crab-stick",
        "name": "Ham & Crab stick",
        "nameMy": "ဝက်ပေါင်ခြောက်နှင့် ကဏန်းချောင်းပီဇာ",
        "price": 18900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 18900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 47900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 44900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 68900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 64900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 64900
          }
        ]
      },
      {
        "slug": "hawaiian",
        "name": "Hawaiian",
        "nameMy": "ဟာဝိုင်ယန်ပီဇာ",
        "price": 18900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 18900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 47900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 44900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 68900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 64900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 64900
          }
        ]
      },
      {
        "slug": "bbq-chicken-deluxe",
        "name": "BBQ Chicken Deluxe",
        "nameMy": "ဘီဘီကျူး ကြက်သားဒီလပ်စ်ပီဇာ",
        "price": 18900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 18900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 47900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 44900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 68900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 64900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 64900
          }
        ]
      },
      {
        "slug": "chicken-trio",
        "name": "Chicken Trio",
        "nameMy": "ကြက်သားသုံးမျိုးပီဇာ",
        "price": 18900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 18900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 47900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 44900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 68900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 64900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 64900
          }
        ]
      },
      {
        "slug": "double-pepperoni",
        "name": "Double Pepperoni",
        "nameMy": "ပက်ပရိုနီနှစ်ဆပီဇာ",
        "price": 18900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 18900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 47900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 44900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 68900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 64900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 64900
          }
        ]
      },
      {
        "slug": "ham-mushroom",
        "name": "Ham & Mushroom",
        "nameMy": "ဝက်ပေါင်ခြောက်နှင့် မှိုပီဇာ",
        "price": 18900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 18900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 47900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 30900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 44900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 68900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 64900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 46900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 64900
          }
        ]
      },
      {
        "slug": "aloha",
        "name": "Aloha",
        "nameMy": "အလိုဟာပီဇာ",
        "price": 20900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 20900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 36900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 51900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 46900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 54900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 70900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 66900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 66900
          }
        ]
      },
      {
        "slug": "meat-deluxe",
        "name": "Meat Deluxe",
        "nameMy": "အသားဒီလပ်စ်ပီဇာ",
        "price": 20900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 20900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 36900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 51900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 46900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 54900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 70900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 66900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 66900
          }
        ]
      },
      {
        "slug": "bbq-pork-deluxe",
        "name": "BBQ Pork Deluxe",
        "nameMy": "ဘီဘီကျူး ဝက်သားဒီလပ်စ်ပီဇာ",
        "price": 20900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 20900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 36900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 51900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 46900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 54900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 70900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 66900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 66900
          }
        ]
      },
      {
        "slug": "super-deluxe",
        "name": "Super Deluxe",
        "nameMy": "စူပါဒီလပ်စ်ပီဇာ",
        "price": 20900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 20900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 36900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 51900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 32900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 46900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 54900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 70900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 66900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 48900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 66900
          }
        ]
      },
      {
        "slug": "seafood-deluxe",
        "name": "Seafood Deluxe",
        "nameMy": "ပင်လယ်စာ ဒီလပ်စ်ပီဇာ",
        "price": 21900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 21900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 38900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 53900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 34900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 49900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 56900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 74900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 72900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 72900
          }
        ]
      },
      {
        "slug": "shrimp-cocktail",
        "name": "Shrimp Cocktail",
        "nameMy": "ပုစွန်ကော့တေးပီဇာ",
        "price": 21900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 21900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 38900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 53900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 34900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 49900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 56900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 74900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 72900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 72900
          }
        ]
      },
      {
        "slug": "seafood-cocktail",
        "name": "Seafood cocktail",
        "nameMy": "ပင်လယ်စာကော့တေးပီဇာ",
        "price": 21900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 21900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 38900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 53900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 34900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 49900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 56900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 74900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 72900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 72900
          }
        ]
      },
      {
        "slug": "tropical-seafood",
        "name": "Tropical Seafood",
        "nameMy": "ထရော့ပီကယ် ပင်လယ်စာပီဇာ",
        "price": 21900,
        "variants": [
          {
            "size": "Small",
            "crust": "Pan Crust",
            "price": 21900
          },
          {
            "size": "Medium",
            "crust": "Pan Crust",
            "price": 38900
          },
          {
            "size": "Large",
            "crust": "Pan Crust",
            "price": 53900
          },
          {
            "size": "Medium",
            "crust": "Thin Crust",
            "price": 34900
          },
          {
            "size": "Large",
            "crust": "Thin Crust",
            "price": 49900
          },
          {
            "size": "Small",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 56900
          },
          {
            "size": "Medium",
            "crust": "Extra Cheesy Sausage Bites",
            "price": 74900
          },
          {
            "size": "Small",
            "crust": "Extreme Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Cheese Crust",
            "price": 72900
          },
          {
            "size": "Small",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 52900
          },
          {
            "size": "Medium",
            "crust": "Extreme Sausage & Cheese Crust",
            "price": 72900
          }
        ]
      }
    ]
  },
  {
    "category": "Pasta",
    "categoryMy": "ပါစတာ",
    "items": [
      {
        "slug": "stir-fried-pasta-seafood-thai",
        "name": "Stir Fried Pasta with Seafood in Thai Spicy Sauce",
        "nameMy": "ထိုင်းအစပ်ဆော့စ် ပင်လယ်စာပါစတာ",
        "price": 22900,
        "variants": []
      },
      {
        "slug": "stir-fried-pasta-sausage-thai",
        "name": "Stir Fried Pasta with Sausage in Thai Spicy Sauce",
        "nameMy": "ထိုင်းအစပ်ဆော့စ် ဝက်အူချောင်းပါစတာ",
        "price": 20900,
        "variants": []
      },
      {
        "slug": "classic-pasta-carbonara",
        "name": "Classic Pasta Carbonara",
        "nameMy": "ကာဗိုနာရာပါစတာ",
        "price": 28900,
        "variants": []
      },
      {
        "slug": "pasta-shrimp-rose",
        "name": "Pasta Shrimp Rose",
        "nameMy": "ပုစွန်ရို့စ်ပါစတာ",
        "price": 28900,
        "variants": []
      },
      {
        "slug": "ham-mushroom-pasta",
        "name": "Ham & Mushroom",
        "nameMy": "ဝက်ပေါင်ခြောက်နှင့်မှိုပါစတာ",
        "price": 28900,
        "variants": []
      },
      {
        "slug": "veggie-pasta-mushroom-cream",
        "name": "Veggie Pasta Mushroom Cream Sauce",
        "nameMy": "မှိုခရင်မ်ဆော့စ် ဟင်းသီးဟင်းရွက်ပါစတာ",
        "price": 26900,
        "variants": []
      }
    ]
  },
  {
    "category": "Appetizers",
    "categoryMy": "အမြည်း",
    "items": [
      {
        "slug": "bbq-chicken-wings",
        "name": "BBQ Chicken Wings",
        "nameMy": "ဘီဘီကျူး ကြက်တောင်ပံ",
        "price": 14900,
        "variants": [
          {
            "size": "4 pcs",
            "crust": "",
            "price": 14900
          },
          {
            "size": "6 pcs",
            "crust": "",
            "price": 19900
          },
          {
            "size": "10 pcs",
            "crust": "",
            "price": 33900
          }
        ]
      },
      {
        "slug": "korean-chicken-wings",
        "name": "Korean Style Chicken Wings",
        "nameMy": "ကိုရီးယားစတိုင် ကြက်တောင်ပံ",
        "price": 12900,
        "variants": [
          {
            "size": "4 pcs",
            "crust": "",
            "price": 12900
          },
          {
            "size": "6 pcs",
            "crust": "",
            "price": 18900
          },
          {
            "size": "10 pcs",
            "crust": "",
            "price": 29900
          }
        ]
      },
      {
        "slug": "chicken-stick",
        "name": "Chicken Stick",
        "nameMy": "ကြက်သားချောင်း",
        "price": 14900,
        "variants": [
          {
            "size": "10 pcs",
            "crust": "",
            "price": 14900
          }
        ]
      },
      {
        "slug": "chicken-nugget",
        "name": "Chicken Nugget",
        "nameMy": "ကြက်သားနပ်ဂတ်",
        "price": 15900,
        "variants": [
          {
            "size": "5 pcs",
            "crust": "",
            "price": 15900
          }
        ]
      },
      {
        "slug": "french-fries-menu",
        "name": "French Fries",
        "nameMy": "အာလူးချောင်းကြော်",
        "price": 9900,
        "variants": []
      },
      {
        "slug": "bread-stick",
        "name": "Bread Stick",
        "nameMy": "ပေါင်မုန့်ချောင်း",
        "price": 8900,
        "variants": []
      },
      {
        "slug": "cheese-garlic-bread",
        "name": "Cheese Garlic Bread",
        "nameMy": "ချိစ် ကြက်သွန်ဖြူပေါင်မုန့်",
        "price": 15900,
        "variants": []
      },
      {
        "slug": "garlic-bread",
        "name": "Garlic Bread",
        "nameMy": "ကြက်သွန်ဖြူပေါင်မုန့်",
        "price": 8900,
        "variants": []
      }
    ]
  },
  {
    "category": "Jumbo Pizza Puff",
    "categoryMy": "ဂျမ်ဘို ပီဇာပတ်ဖ်",
    "items": [
      {
        "slug": "puff-meat-trio",
        "name": "Meat Trio",
        "nameMy": "အသားသုံးမျိုး ပီဇာပတ်ဖ်",
        "price": 22900,
        "variants": []
      },
      {
        "slug": "puff-hawaiian",
        "name": "Hawaiian",
        "nameMy": "ဟာဝိုင်ယန် ပီဇာပတ်ဖ်",
        "price": 22900,
        "variants": []
      },
      {
        "slug": "puff-pineapple-chilli-chicken",
        "name": "Pineapple Chilli Chicken",
        "nameMy": "နာနတ်သီး ငရုတ်သီးကြက်သား ပီဇာပတ်ဖ်",
        "price": 22900,
        "variants": []
      },
      {
        "slug": "puff-sausage-crab-sticks",
        "name": "Sausage and Crab Sticks",
        "nameMy": "ဝက်အူချောင်းနှင့် ကဏန်းချောင်း ပီဇာပတ်ဖ်",
        "price": 22900,
        "variants": []
      }
    ]
  }
] as const;

export async function seedPrintedMenu(tx: Prisma.TransactionClient) {
  for (const [order, group] of printedMenu.entries()) {
    const category = await tx.category.upsert({
      where: { name: group.category },
      update: {},
      create: { name: group.category, nameMy: group.categoryMy, sortOrder: order },
    });
    for (const [sortOrder, item] of group.items.entries()) {
      const product = await tx.product.upsert({
        where: { slug: item.slug },
        update: {},
        create: {
          slug: item.slug, name: item.name, nameMy: item.nameMy,
          categoryId: category.id, sortOrder, price: item.price,
          description: "", descriptionMy: "", published: true,
          spicy: item.slug.includes("thai") || item.slug.includes("chilli"),
        },
      });
      for (const variant of item.variants) {
        await tx.variant.upsert({
          where: { productId_size_crust: { productId: product.id, size: variant.size, crust: variant.crust } },
          update: {},
          create: { productId: product.id, size: variant.size, crust: variant.crust, price: variant.price },
        });
      }
    }
  }
}
