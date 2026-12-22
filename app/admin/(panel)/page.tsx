import { ArrowRight, BookOpen, CircleOff, FilePenLine, Plus, QrCode } from "lucide-react";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Empty, Heading, Thumbnail } from "./fields";

export default async function Dashboard() {
  await requireUser();
  const [categories, published, drafts, soldOut, recent] = await Promise.all([
    prisma.category.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { products: true } } },
    }),
    prisma.product.count({ where: { published: true } }),
    prisma.product.count({ where: { published: false } }),
    prisma.product.count({ where: { available: false, published: true } }),
    prisma.product.findMany({ orderBy: { id: "desc" }, take: 5, include: { category: true } }),
  ]);
  const stats = [
    { name: "Published items", total: published, icon: BookOpen, href: "published" },
    { name: "Sold out", total: soldOut, icon: CircleOff, href: "sold-out" },
    { name: "Drafts", total: drafts, icon: FilePenLine, href: "drafts" },
  ];
  return (
    <>
      <Heading title="Dashboard" description="An overview of your restaurant menu.">
        <Link href="/admin/products/new" className="adm-btn">
          <Plus size={17} />
          Add item
        </Link>
      </Heading>
      <div className="adm-stats">
        {stats.map(({ name, total, icon: Icon, href }) => (
          <Link className="adm-card" key={href} href={`/admin/products?status=${href}`}>
            <span>
              <Icon size={19} />
              {name}
            </span>
            <strong>{total}</strong>
          </Link>
        ))}
      </div>
      <div className="adm-columns">
        <section className="adm-card">
          <div className="adm-row">
            <h2>Recently added</h2>
            <Link className="adm-link" href="/admin/products">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          {recent.length === 0 && <Empty>Add your first menu item to get started.</Empty>}
          {recent.map((item) => (
            <Link key={item.id} href={`/admin/products/${item.id}/edit`} className="adm-list-row">
              <Thumbnail image={item.image} />
              <div className="adm-grow">
                <strong>{item.name}</strong>
                <small>{item.category.name}</small>
              </div>
              <span className={`adm-chip ${item.published ? (item.available ? "" : "warn") : "muted"}`}>
                {item.published ? (item.available ? "Live" : "Sold out") : "Draft"}
              </span>
            </Link>
          ))}
        </section>
        <div className="adm-stack">
          <section className="adm-card">
            <div className="adm-row">
              <h2>Categories</h2>
              <Link className="adm-link" href="/admin/categories">
                Manage <ArrowRight size={15} />
              </Link>
            </div>
            {!categories.length && <Empty>Add a category before creating your first item.</Empty>}
            {categories.map(({ id, name, _count }) => (
              <div className="adm-meter" key={id}>
                <div className="adm-row">
                  {name}
                  <strong>{_count.products}</strong>
                </div>
                <meter value={_count.products} min={0} max={published + drafts || 1} aria-label={name} />
              </div>
            ))}
          </section>
          <Link href="/admin/qr-codes" className="adm-card adm-row adm-qr">
            <QrCode size={29} />
            <div className="adm-grow">
              <h2>Share your menu</h2>
              <small>Download a printable QR code</small>
            </div>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </>
  );
}
