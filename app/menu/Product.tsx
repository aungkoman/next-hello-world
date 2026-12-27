import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronRight, CupSoda, Flame, Pizza, Star, X } from "lucide-react";
import type { MenuProduct } from "@/lib/menu";
import { discounted } from "@/lib/prices";
import { useLanguage } from "./language";
import styles from "./menu.module.css";

type Props = { product: MenuProduct };

// Use normal URLs so links can be copied or opened in new tabs. A same-tab
// visit opens a dialog and keeps the list's filters and scroll position.
export function ProductLink({
  product,
  className,
  children,
  describedBy,
}: Props & {
  describedBy?: string;
  className: string;
  children: React.ReactNode;
}) {
  const { name } = useLanguage();
  return (
    <a
      className={className}
      aria-label={name(product)}
      aria-describedby={describedBy}
      href={`/menu/${encodeURIComponent(product.slug)}`}
      onClick={(event) => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.history.pushState({ fromMenu: true }, "", event.currentTarget.href);
      }}
    >
      {children}
    </a>
  );
}

function Photo({ product, large = false }: Props & { large?: boolean }) {
  if (!product.image) return <Pizza size={56} aria-hidden="true" />;
  return (
    <Image
      src={product.image}
      alt=""
      fill
      unoptimized={product.image.startsWith("https:")}
      sizes={
        large ? "(max-width: 620px) 100vw, 600px" : "(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 310px"
      }
      loading={large ? "eager" : "lazy"}
      style={{
        objectFit: product.image.startsWith("/food/pizzas/") ? "contain" : "cover",
        filter: product.available ? undefined : "grayscale(85%)",
      }}
    />
  );
}

function Price({ product, value = product.price }: Props & { value?: number }) {
  const { money } = useLanguage();
  return product.promotion ? (
    <>
      <del>{money(value)}</del> {money(discounted(value, product.promotion.percent))}
    </>
  ) : (
    money(value)
  );
}

function Badges({ product, showStar }: Props & { showStar: boolean }) {
  const { t } = useLanguage();
  return (
    <div className={styles.badges}>
      {!product.available && <span className={styles.sold}>{t("Sold out", "ကုန်သွားပါပြီ")}</span>}
      {product.available && product.promotion && (
        <span className={styles.offer}>−{product.promotion.percent}%</span>
      )}
      {product.isNew && <span className={styles.new}>{t("New", "အသစ်")}</span>}
      {product.spicy && (
        <span className={styles.spicy}>
          <Flame size={14} fill="currentColor" />
          {t("Spicy", "အစပ်")}
        </span>
      )}
      {product.bestSeller && showStar && (
        <span className={styles.star}>
          <Star size={13} fill="currentColor" />
          {t("Best seller", "အရောင်းရဆုံး")}
        </span>
      )}
    </div>
  );
}

export function ProductCard({ product, showStar }: Props & { showStar: boolean }) {
  const { name, t } = useLanguage();
  return (
    <ProductLink product={product} className={styles.card} describedBy={`price-${product.id}`}>
      <div className={styles.photo}>
        <Photo product={product} />
        <Badges product={product} showStar={showStar} />
      </div>
      <div className={styles.cardText}>
        <h3>{name(product)}</h3>
        <p>{t(product.description, product.descriptionMy)}</p>
        <div className={styles.price} id={`price-${product.id}`}>
          <div>
            {!product.available && <span className="sr-only">{t("Sold out", "ကုန်သွားပါပြီ")}</span>}
            {product.variants.length > 0 && <small>{t("From", "စျေးနှုန်း")} </small>}
            <Price product={product} />
          </div>
          <ArrowUpRight size={18} aria-hidden="true" />
        </div>
      </div>
    </ProductLink>
  );
}

export function DrinkList({ items }: { items: MenuProduct[] }) {
  const { name, option } = useLanguage();
  return (
    <ul className={styles.drinkList}>
      {items.map((product) => (
        <li key={product.id}>
          <ProductLink
            product={product}
            className={styles.drink}
            describedBy={`status-${product.id} price-${product.id}`}
          >
            <div className={styles.drinkName}>
              <h3>{name(product)}</h3>
              <div id={`status-${product.id}`}>
                <Badges product={product} showStar />
              </div>
            </div>
            <div className={styles.drinkPrices} id={`price-${product.id}`}>
              {product.variants.length ? (
                product.variants.map((variant) => (
                  <div key={variant.id}>
                    <span>{[option(variant.size), option(variant.crust)].filter(Boolean).join(" · ")}</span>
                    <strong>
                      <Price product={product} value={variant.price} />
                    </strong>
                  </div>
                ))
              ) : (
                <strong>
                  <Price product={product} />
                </strong>
              )}
            </div>
            <ChevronRight size={16} aria-hidden="true" />
          </ProductLink>
        </li>
      ))}
    </ul>
  );
}

function Prices({ product }: Props) {
  const { t, option } = useLanguage();
  const { variants, promotion } = product;
  const showCrust = variants.some((v) => v.crust);
  return (
    <>
      {promotion && (
        <p className={styles.saving}>
          {t(promotion.title, promotion.titleMy)} · −{promotion.percent}%
        </p>
      )}
      {!variants.length ? (
        <div className={styles.price}>
          <Price product={product} />
        </div>
      ) : (
        <table className={styles.prices}>
          <thead>
            <tr>
              <th>{t("Size", "အရွယ်အစား")}</th>
              {showCrust && <th>{t("Crust", "အနားသား")}</th>}
              <th>{t("Price", "စျေးနှုန်း")}</th>
            </tr>
          </thead>
          <tbody>
            {variants.map((v) => (
              <tr key={v.id}>
                <td>{option(v.size)}</td>
                {showCrust && <td>{option(v.crust)}</td>}
                <td>
                  <Price product={product} value={v.price} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export function ProductDialog({ product, drink }: Props & { drink: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t, name } = useLanguage();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function dismiss() {
    if (window.history.state?.fromMenu) window.history.back();
    else window.history.replaceState(null, "", "/menu");
  }

  return (
    <dialog
      className={styles.dialog}
      ref={ref}
      aria-labelledby="product-name"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <button type="button" onClick={dismiss} aria-label={t("Close", "ပိတ်ရန်")} className={styles.close}>
        <X size={20} />
      </button>
      <div className={styles.detail}>
        {drink && !product.image ? (
          <div className={styles.drinkDetail}>
            <CupSoda size={28} aria-hidden="true" />
          </div>
        ) : (
          <div className={styles.photo}>
            <Photo product={product} large />
          </div>
        )}
        <div className={styles.detailText}>
          <Badges product={product} showStar />
          <h2 id="product-name">{name(product)}</h2>
          {t(product.description, product.descriptionMy) && (
            <p>{t(product.description, product.descriptionMy)}</p>
          )}
          <Prices product={product} />
        </div>
      </div>
    </dialog>
  );
}
