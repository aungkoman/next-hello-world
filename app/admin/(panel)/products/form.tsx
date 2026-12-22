import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveProduct } from "../actions";
import { Photo, Save } from "../controls";
import { Bilingual, Heading, Position, RecordId, Toggle } from "../fields";
import { PriceOptions } from "./price-options";

export async function ProductForm({ itemId }: { itemId?: string }) {
  await requireUser();
  if (itemId !== undefined && !/^[1-9]\d{0,9}$/.test(itemId)) notFound();
  const [categories, product] = await Promise.all([
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    itemId
      ? prisma.product.findUnique({
          where: { id: Number(itemId) },
          include: { variants: { orderBy: { id: "asc" } } },
        })
      : null,
  ]);
  if (itemId && !product) notFound();
  if (!categories.length)
    return (
      <div className="adm-card adm-stack">
        <h1>Create a category first</h1>
        <p>Every menu item needs a category.</p>
        <Link className="adm-btn" href="/admin/categories">
          Manage categories
        </Link>
      </div>
    );
  return (
    <>
      <Heading
        title={product ? "Edit item" : "Add item"}
        description="The English text is used when a Myanmar translation is empty."
      />
      <Save action={saveProduct} message="Item saved" returnTo="/admin/products" submit="Save item">
        <RecordId id={product?.id} />
        <div className="adm-columns">
          <div className="adm-stack">
            <section className="adm-card adm-stack">
              <h2>Item details</h2>
              <Bilingual value={product?.name} myanmar={product?.nameMy} />
              <label className="adm-field">
                Description (English)
                <textarea name="description" defaultValue={product?.description} maxLength={2000} rows={3} />
              </label>
              <label className="adm-field">
                Description (Myanmar)
                <textarea
                  lang="my"
                  name="descriptionMy"
                  defaultValue={product?.descriptionMy}
                  maxLength={2000}
                  rows={3}
                />
              </label>
              <div className="adm-pair">
                <label className="adm-field">
                  Category
                  <select aria-label="Category" name="categoryId" defaultValue={product?.categoryId} required>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
                <Position value={product?.sortOrder} />
              </div>
            </section>
            <PriceOptions price={product?.price} options={product?.variants ?? []} />
          </div>
          <div className="adm-stack">
            <section className="adm-card adm-stack">
              <h2>Visibility</h2>
              <Toggle label="Published" name="published" value={product?.published ?? false} />
              <Toggle label="Available" name="available" value={product?.available} />
              <p>Unpublished items stay in drafts. Unavailable items appear as sold out.</p>
            </section>
            <section className="adm-card adm-stack">
              <Photo src={product?.image} />
              {product?.image && <Toggle label="Remove photo" name="clearImage" value={false} />}
            </section>
            <section className="adm-card adm-stack">
              <h2>Badges</h2>
              <Toggle label="Best seller" name="bestSeller" value={product?.bestSeller ?? false} />
              <Toggle label="New" name="isNew" value={product?.isNew ?? false} />
              <Toggle label="Spicy" name="spicy" value={product?.spicy ?? false} />
            </section>
          </div>
        </div>
      </Save>
    </>
  );
}
