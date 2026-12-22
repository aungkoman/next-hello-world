import type { Banner } from "@prisma/client";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { removeBanner, saveBanner } from "../actions";
import { Editor, Photo, Remove, Save } from "../controls";
import { Bilingual, Empty, Heading, Position, ProductSelect, RecordId, Thumbnail, Toggle } from "../fields";

type Product = { id: number; name: string; published: boolean };

function BannerEditor({ items, banner }: { items: Product[]; banner?: Banner }) {
  return (
    <Editor title={banner ? `Edit ${banner.title}` : "Add banner"} edit={!!banner}>
      <Save action={saveBanner} message="Banner saved" submit="Save banner">
        <RecordId id={banner?.id} />
        <Bilingual label="Title" name="title" value={banner?.title} myanmar={banner?.titleMy} />
        <Bilingual
          label="Subtitle"
          name="subtitle"
          value={banner?.subtitle}
          myanmar={banner?.subtitleMy}
          required={false}
        />
        <Photo label="Banner image" src={banner?.image} required />
        <p>Use a wide photo (16:9 or wider) with the dish on the right.</p>
        <div className="adm-pair">
          <ProductSelect items={items} selected={banner?.productId} optional />
          <Position value={banner?.sortOrder} />
        </div>
        <Toggle label="Active" value={banner?.active} />
      </Save>
    </Editor>
  );
}

export default async function Banners() {
  await requireUser();
  const [items, banners] = await Promise.all([
    prisma.product.findMany({ select: { id: true, name: true, published: true }, orderBy: { name: "asc" } }),
    prisma.banner.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }),
  ]);
  return (
    <>
      <Heading
        title="Banners"
        description="Highlight dishes at the top of the menu. Banners linked to drafts stay hidden."
      >
        <BannerEditor items={items} />
      </Heading>
      <section className="adm-card">
        {!banners.length && <Empty>Add a banner to feature a dish.</Empty>}
        {banners.map((banner) => {
          const item = items.find((item) => item.id === banner.productId);
          const visible = banner.active && item?.published !== false;
          return (
            <div key={banner.id} className="adm-list-row">
              <Thumbnail image={banner.image} />
              <div className="adm-grow">
                <strong>{banner.title}</strong>
                <small>
                  Order {banner.sortOrder} · {item?.name || "No link"}
                </small>
              </div>
              <span className={visible ? "adm-chip" : "adm-chip muted"}>{visible ? "Live" : "Hidden"}</span>
              <div className="adm-actions">
                <BannerEditor banner={banner} items={items} />
                <Remove id={banner.id} name={banner.title} action={removeBanner} />
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
