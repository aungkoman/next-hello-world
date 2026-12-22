import { Plus } from "lucide-react";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Heading } from "../fields";
import { Items } from "./items";

export default async function Products({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireUser();
  const [items, categories, { status }] = await Promise.all([
    prisma.product.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "desc" }],
      select: {
        id: true,
        name: true,
        nameMy: true,
        categoryId: true,
        price: true,
        image: true,
        available: true,
        published: true,
        _count: { select: { variants: true } },
      },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    searchParams,
  ]);
  return (
    <>
      <Heading title="Menu items" description="Manage pricing, visibility and availability.">
        <Link href="/admin/products/new" className="adm-btn">
          <Plus size={17} />
          Add item
        </Link>
      </Heading>
      <Items key={status} items={items} categories={categories} initialStatus={status} />
    </>
  );
}
