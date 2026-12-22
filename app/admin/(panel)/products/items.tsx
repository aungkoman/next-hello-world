"use client";

import { Pencil, Search } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { removeProduct, setAvailability } from "../actions";
import { Remove } from "../controls";
import { Empty, Thumbnail } from "../fields";

type Item = {
  id: number;
  name: string;
  nameMy: string;
  categoryId: number;
  price: number;
  image: string | null;
  available: boolean;
  published: boolean;
  _count: { variants: number };
};

function Availability({ item }: { item: Item }) {
  const [pending, run] = useTransition();
  return (
    <button
      type="button"
      className={`adm-chip adm-availability ${item.available ? "" : "warn"}`}
      aria-label={`Mark ${item.name} ${item.available ? "sold out" : "available"}`}
      disabled={pending}
      title={item.available ? "Mark sold out" : "Make available"}
      onClick={() => {
        const data = new FormData();
        data.set("id", String(item.id));
        data.set("available", String(!item.available));
        run(async () => {
          const result = await setAvailability(data);
          if (result.error) window.alert(result.error);
        });
      }}
    >
      <span />
      {item.available ? "Available" : "Sold out"}
    </button>
  );
}

export function Items({
  items,
  categories,
  initialStatus,
}: {
  items: Item[];
  categories: { id: number; name: string }[];
  initialStatus?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState(initialStatus || "");
  const filtered = items.filter((item) => {
    if (category && item.categoryId !== +category) return false;
    if (status === "drafts" && item.published) return false;
    if (status === "published" && !item.published) return false;
    if (status === "sold-out" && (!item.published || item.available)) return false;
    return (item.name + " " + item.nameMy).toLowerCase().includes(query.trim().toLowerCase());
  });
  return (
    <section className="adm-card">
      <div className="adm-filter">
        <label className="adm-field adm-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search items"
            aria-label="Search items"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className="adm-field">
          <select
            aria-label="Category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="adm-field">
          <select aria-label="Status" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">All statuses</option>
            <option value="published">Published</option>
            <option value="drafts">Drafts</option>
            <option value="sold-out">Sold out</option>
          </select>
        </label>
      </div>
      {!filtered.length && (
        <Empty>{items.length ? "No items match these filters." : "Your menu is empty."}</Empty>
      )}
      {filtered.map((item) => (
        <div key={item.id} className="adm-list-row adm-product">
          <Thumbnail image={item.image} />
          <Link className="adm-grow" href={`/admin/products/${item.id}/edit`}>
            <strong>{item.name}</strong>
            {!item.published && <span className="adm-chip muted">Draft</span>}
            <small>{categories.find((c) => c.id === item.categoryId)?.name}</small>
          </Link>
          <div className="adm-price">
            {item._count.variants > 0 && "From "}
            {item.price.toLocaleString("en-US")} Ks
            {!!item._count.variants && <small>{item._count.variants} options</small>}
          </div>
          <Availability item={item} />
          <div className="adm-actions">
            <Link
              className="adm-icon"
              href={`/admin/products/${item.id}/edit`}
              aria-label={`Edit ${item.name}`}
            >
              <Pencil size={16} />
            </Link>
            <Remove id={item.id} name={item.name} action={removeProduct} />
          </div>
        </div>
      ))}
    </section>
  );
}
