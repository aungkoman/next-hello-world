# Menu images and seed data

The printed menu has **48 products**. Prices are whole Myanmar kyat (MMK). The [archived original PNGs](images/) are linked from the seed data using relative `sourceImage` paths. Other supplied pizza photos are stored directly as optimized WebP assets.

| Seed file | Contents | Import command |
| --- | --- | --- |
| [printed-menu.json](seeders/printed-menu.json) | 17 pizzas, 6 pasta dishes, 8 appetizers and 4 Jumbo Pizza Puffs from pages 1–10 | `npm run db:printed-menu` |
| [beverages.json](seeders/beverages.json) | 8 beverages and 5 soft drinks from [pages 11–12](images/11-12-Beverages.png) | `npm run db:drinks` |
| [demo-food.json](seeders/demo-food.json) | 9 sample dishes, sample pizza surcharges, one promotion and one banner | `npm run db:seed -- --demo` |

## Loading MySQL

Complete the [local setup](../README.md#run-locally) through `npm run db:migrate`. To start with only the printed menu, run these commands from the repository root.

```sh
npm run db:seed
npm run db:printed-menu
npm run db:drinks
```

For a development demo, use `npm run db:seed -- --demo` instead. It loads both printed files and adds the nine sample dishes only if there are no categories yet.

The imports add missing products by slug. Repeating the commands preserves existing prices, variants, availability and staff photos. The food import fills empty photo fields for all 17 pizzas below and replaces the old Hawaiian stock photo. Run `npm run db:menu-images` to backfill only images on existing products; custom staff photos are preserved. The drink import moves the original Fresh Lemonade and Iced Tea samples to drafts when they still match the old demo entries.

**Older demos** may already have a Hawaiian pizza with sample pricing. Review that item in the admin panel because the import preserves its existing prices. New databases use the printed Hawaiian starting at 18,900 Ks.

## Checking the prices

- Pages 1–10 have 195 size, crust or portion prices across 21 dishes and 14 dishes with a single price. The data comes from the [repository transcription](https://github.com/aungkoman/next-hello-world/commit/13accc8b66b40df92811f1c1c214ad57215fadac). Check these prices against the original pages before launch.
- Pages 11–12 have 15 prices. Coke and Sprite each have Regular and Pitcher options. Coke 1.24L is a separate item.
- The lowest variant price is the starting price. Omitted size and crust combinations are unavailable. Review the Myanmar translations before publishing.

## Pizza photos

| Archived PNG or supplied WebP | Menu slug | Starting price |
| --- | --- | ---: |
| [Double Pepperoni](images/Double-Pepperoni.png) | `double-pepperoni` | 18,900 Ks |
| [Chicken Caldo](images/Chicken-Caldo.png) | `chicken-caldo` | 16,900 Ks |
| [Double Cheese](images/Double-Cheese.png) | `double-cheese` | 16,900 Ks |
| [Aloha](images/Aloha.png) | `aloha` | 20,900 Ks |
| [BBQ Chicken Deluxe](images/BBQ-Chicken-Deluxe.png) | `bbq-chicken-deluxe` | 18,900 Ks |
| [Ham & Crab stick](images/Ham-Crab-Sticks.png) | `ham-crab-stick` | 18,900 Ks |
| [BBQ Pork Deluxe](images/BBQ-Pork-Deluxe.png) | `bbq-pork-deluxe` | 20,900 Ks |
| [Veggie](../public/food/pizzas/veggie.webp) | `veggie` | 16,900 Ks |
| [Hawaiian](../public/food/pizzas/hawaiian.webp) | `hawaiian` | 18,900 Ks |
| [Chicken Trio](../public/food/pizzas/chicken-trio.webp) | `chicken-trio` | 18,900 Ks |
| [Ham & Mushroom](../public/food/pizzas/ham-mushroom.webp) | `ham-mushroom` | 18,900 Ks |
| [Meat Deluxe](../public/food/pizzas/meat-deluxe.webp) | `meat-deluxe` | 20,900 Ks |
| [Super Deluxe](../public/food/pizzas/super-deluxe.webp) | `super-deluxe` | 20,900 Ks |
| [Seafood Deluxe](../public/food/pizzas/seafood-deluxe.webp) | `seafood-deluxe` | 21,900 Ks |
| [Shrimp Cocktail](../public/food/pizzas/shrimp-cocktail.webp) | `shrimp-cocktail` | 21,900 Ks |
| [Seafood cocktail](../public/food/pizzas/seafood-cocktail.webp) | `seafood-cocktail` | 21,900 Ks |
| [Tropical Seafood](../public/food/pizzas/tropical-seafood.webp) | `tropical-seafood` | 21,900 Ks |

The app serves [pizza WebPs](../public/food/pizzas/) and the [beverage spread](../public/food/drinks.webp) from `public/food/`. Docker includes the seed JSON and web images. Seven pizza PNGs and the beverage source PNG remain archived in this directory; the remaining ten pizza images are stored as WebP assets in `public/food/pizzas/`.
