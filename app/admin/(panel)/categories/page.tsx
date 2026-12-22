import type { Category } from "@prisma/client";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveCategory, removeCategory } from "../actions";
import { Editor, Remove, Save } from "../controls";
import { Bilingual, Empty, Heading, Position, RecordId } from "../fields";

function CategoryEditor({ category }: { category?: Category }) {
  return (
    <Editor title={category ? `Edit ${category.name}` : "Add category"} edit={!!category}>
      <Save action={saveCategory} message="Category saved" submit="Save category">
        <RecordId id={category?.id} />
        <Bilingual value={category?.name} myanmar={category?.nameMy} />
        <Position value={category?.sortOrder} />
      </Save>
    </Editor>
  );
}

export default async function Categories() {
  await requireUser();
  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    include: { _count: { select: { products: true } } },
  });
  return (
    <>
      <Heading
        title="Categories"
        description="Lower display numbers appear first. Empty categories stay hidden."
      >
        <CategoryEditor />
      </Heading>
      <section className="adm-card">
        {!categories.length && <Empty>Add your first category.</Empty>}
        {categories.map((category) => (
          <div key={category.id} className="adm-list-row">
            <span className="adm-order" title="Display order">
              {category.sortOrder}
            </span>
            <div className="adm-grow">
              <strong>{category.name}</strong>
              <small lang="my">{category.nameMy}</small>
            </div>
            <span className="adm-chip muted">
              {category._count.products} {category._count.products === 1 ? "item" : "items"}
            </span>
            <div className="adm-actions">
              <CategoryEditor category={category} />
              <Remove id={category.id} name={category.name} action={removeCategory} />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
