"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import localFont from "next/font/local";
import {
  ArrowRight,
  CanSoda,
  ChefHat,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CupSoda,
  Drumstick,
  Globe,
  LayoutGrid,
  Pizza,
  Search,
  SlidersHorizontal,
  Soup,
  Utensils,
  X,
} from "lucide-react";
import type { getMenu, MenuProduct } from "@/lib/menu";
import Brand from "./Brand";
import DrinkPhoto from "./DrinkPhoto";
import { Myanmar, useLanguage } from "./language";
import { DrinkList, ProductCard, ProductDialog, ProductLink } from "./Product";
import styles from "./menu.module.css";

const display = localFont({
  src: [
    { path: "./fonts/fraunces.woff2", weight: "800" },
    { path: "./fonts/fraunces-italic.woff2", weight: "900", style: "italic" },
  ],
  variable: "--menu-display",
});

type MenuData = Awaited<ReturnType<typeof getMenu>>;
type Props = MenuData & { myanmar: boolean };

export default function Menu({ myanmar, ...data }: Props) {
  const [my, setMy] = useState(myanmar);

  function languageChanged(value: string) {
    setMy(value === "my");
    document.cookie = `menu-language=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  return (
    <Myanmar.Provider value={my}>
      <div className={`${styles.page} ${display.variable}`} lang={my ? "my" : "en"}>
        <Catalog {...data} languageChanged={languageChanged} />
      </div>
    </Myanmar.Provider>
  );
}

function Featured({ banners, products }: Pick<MenuData, "banners"> & { products: MenuProduct[] }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const banner = banners[index % banners.length];
  const product = products.find((item) => item.id === banner.productId);
  return (
    <section className={styles.hero} aria-label={t("Featured", "အထူးမိတ်ဆက်")}>
      <Image
        src={banner.image}
        alt=""
        fill
        preload
        sizes="(max-width: 1280px) 100vw, 1200px"
        unoptimized={banner.image.startsWith("https:")}
        style={{ objectFit: "cover", objectPosition: "70% 47%" }}
      />
      <div className={styles.heroCopy} aria-live="polite">
        <div className={styles.eyebrow}>
          <ChefHat size={19} strokeWidth={2.3} />
          {t("Chef’s pick", "စားဖိုမှူးအကြိုက်")}
        </div>
        <h2>{t(banner.title, banner.titleMy)}</h2>
        {banner.subtitle && <p>{t(banner.subtitle, banner.subtitleMy)}</p>}
        {product && (
          <ProductLink product={product} className={styles.cta}>
            {t("View details", "အသေးစိတ်ကြည့်ရန်")} <ArrowRight size={18} />
          </ProductLink>
        )}
      </div>
      {banners.length > 1 && (
        <div className={styles.arrows}>
          <button
            type="button"
            aria-label={t("Previous banner", "ယခင်")}
            onClick={() => setIndex((index + banners.length - 1) % banners.length)}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label={t("Next banner", "နောက်တစ်ခု")}
            onClick={() => setIndex((index + 1) % banners.length)}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </section>
  );
}

function drinkIcon(category: string) {
  switch (category.trim().toLowerCase()) {
    case "beverages":
      return CupSoda;
    case "soft drinks":
      return CanSoda;
  }
}

function categoryIcon(category: string) {
  switch (category.trim().toLowerCase()) {
    case "pizza":
    case "jumbo pizza puff":
      return Pizza;
    case "pasta":
      return Soup;
    case "appetizers":
      return Drumstick;
    case "beverages":
    case "soft drinks":
      return CupSoda;
    default:
      return drinkIcon(category) ?? Utensils;
  }
}

function Catalog({
  settings,
  banners,
  categories,
  languageChanged,
}: MenuData & { languageChanged: (value: string) => void }) {
  const { my, name, t } = useLanguage();
  const [categoryId, setCategoryId] = useState(0);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const bar = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const products = categories.flatMap((group) => group.products);
  const selected = products.find((item) => pathname === `/menu/${encodeURIComponent(item.slug)}`);
  const term = query.trim().toLowerCase();

  const filters: Record<string, string> = {
    "": t("All items", "အားလုံး"),
    available: t("Available now", "ရနိုင်သော အစားအစာများ"),
    new: t("New", "အသစ်"),
    spicy: t("Spicy", "အစပ်"),
    discount: t("Special offers", "အထူးလျှော့စျေး"),
  };

  function matches(item: MenuProduct) {
    if (term && ![item.name, item.nameMy].some((value) => value.toLowerCase().includes(term))) return false;
    switch (filter) {
      case "available":
        return item.available;
      case "new":
        return item.isNew;
      case "spicy":
        return item.spicy;
      case "discount":
        return item.promotion !== null;
      default:
        return true;
    }
  }

  function revealResults() {
    if (bar.current && bar.current.getBoundingClientRect().top <= 0) {
      bar.current.parentElement?.scrollIntoView();
    }
  }

  // Keep drinks together so every size and price stays visible in the list.
  const drinks = new Set(categories.filter((group) => drinkIcon(group.name)).map((group) => group.id));
  const best =
    !categoryId && !term && !filter
      ? products.filter((item) => item.bestSeller && !drinks.has(item.categoryId))
      : [];
  const groups = [
    { id: 0, label: t("Best sellers", "အရောင်းရဆုံးများ"), items: best, DrinkIcon: undefined },
    ...categories
      .filter((group) => !categoryId || categoryId === group.id)
      .map((group) => ({
        id: group.id,
        label: name(group),
        DrinkIcon: drinkIcon(group.name),
        items: group.products.filter((item) => !best.includes(item) && matches(item)),
      })),
  ].filter((group) => group.items.length);
  const firstDrink = groups.find((group) => group.DrinkIcon);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Brand settings={settings} />
          <div className={styles.search}>
            <Search size={20} />
            <input
              type="search"
              ref={search}
              placeholder={t("Search menu", "မီနူးတွင် ရှာရန်")}
              aria-label={t("Search menu", "မီနူးတွင် ရှာရန်")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label={t("Clear search", "ရှာထားသည်ကို ဖျက်ရန်")}
                onClick={() => {
                  setQuery("");
                  search.current?.focus();
                }}
              >
                <X size={18} />
              </button>
            )}
          </div>
          <label className={styles.language}>
            <Globe size={19} />
            {my ? "မြန်မာ" : "EN"}
            <ChevronDown size={16} />
            <select
              aria-label={t("Language", "ဘာသာစကား")}
              value={my ? "my" : "en"}
              onChange={(event) => languageChanged(event.target.value)}
            >
              <option value="en">English</option>
              <option value="my">မြန်မာ</option>
            </select>
          </label>
        </div>
      </header>

      <main className={styles.wrap}>
        <h1 className="sr-only">
          {settings.name} · {t("Menu", "မီနူး")}
        </h1>
        {banners.length > 0 && !term && !filter && !drinks.has(categoryId) && (
          <Featured banners={banners} products={products} />
        )}
        <div>
          <div className={styles.bar} ref={bar}>
            <nav className={styles.categories} aria-label={t("Categories", "အမျိုးအစားများ")}>
              {[{ id: 0, name: "All", nameMy: "အားလုံး" }, ...categories].map((category) => {
                const Icon = category.id ? categoryIcon(category.name) : LayoutGrid;
                return (
                  <button
                    type="button"
                    key={category.id}
                    aria-pressed={category.id === categoryId}
                    onClick={(event) => {
                      setCategoryId(category.id);
                      event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                      revealResults();
                    }}
                  >
                    <Icon size={20} /> {name(category)}
                  </button>
                );
              })}
            </nav>
            <label className={styles.filter} data-active={!!filter}>
              <SlidersHorizontal size={18} />
              <span>{t("Filter", "ရွေးချယ်ရန်")}</span>
              <select
                aria-label={t("Filter", "ရွေးချယ်ရန်")}
                value={filter}
                onChange={(event) => {
                  setFilter(event.target.value);
                  revealResults();
                }}
              >
                {Object.entries(filters).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filter && (
            <button type="button" className={styles.clearFilter} onClick={() => setFilter("")}>
              <span className="sr-only">{t("Remove filter", "ရွေးထားသည်ကို ပယ်ဖျက်ရန်")}</span>
              {filters[filter]} <X size={16} />
            </button>
          )}
          {groups.map((group) => (
            <section className={styles.group} key={group.id}>
              {group === firstDrink && <DrinkPhoto />}
              {group.DrinkIcon ? (
                <>
                  <h2 className={styles.drinkHeading}>
                    <group.DrinkIcon aria-hidden="true" />
                    {group.label}
                  </h2>
                  <DrinkList items={group.items} />
                </>
              ) : (
                <>
                  <h2>{group.label}</h2>
                  <div className={styles.grid}>
                    {group.items.map((product) => (
                      <ProductCard key={product.id} product={product} showStar={!!group.id} />
                    ))}
                  </div>
                </>
              )}
            </section>
          ))}
          {!groups.length && (
            <div className={styles.empty} role="status">
              <Search size={30} />
              <h2>
                {products.length ? t("No matches found", "ရှာမတွေ့ပါ") : t("No menu items yet", "မီနူး မရှိသေးပါ")}
              </h2>
              {products.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setCategoryId(0);
                    setFilter("");
                    setQuery("");
                  }}
                >
                  {t("Show all items", "အားလုံးပြရန်")}
                </button>
              )}
            </div>
          )}
        </div>
      </main>
      {selected && (
        <ProductDialog key={selected.id} product={selected} drink={drinks.has(selected.categoryId)} />
      )}
    </>
  );
}
