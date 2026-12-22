import type { Promotion } from "@prisma/client";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { removePromotion, savePromotion } from "../actions";
import { Editor, Remove, Save } from "../controls";
import { Bilingual, Empty, Heading, ProductSelect, RecordId, Toggle } from "../fields";

type Product = { id: number; name: string; published: boolean };

function localTime(date?: Date | null) {
  return date ? new Date(date.getTime() + 390 * 60000).toISOString().slice(0, 16) : "";
}

function PromotionEditor({ items, offer }: { items: Product[]; offer?: Promotion }) {
  return (
    <Editor title={offer ? `Edit ${offer.title}` : "Add promotion"} edit={!!offer}>
      <Save action={savePromotion} message="Promotion saved" submit="Save promotion">
        <RecordId id={offer?.id} />
        <Bilingual label="Title" name="title" value={offer?.title} myanmar={offer?.titleMy} />
        <div className="adm-pair">
          <ProductSelect items={items} selected={offer?.productId} />
          <label className="adm-field">
            Discount (%)
            <input type="number" name="percent" min={1} max={99} required defaultValue={offer?.percent} />
          </label>
        </div>
        <div className="adm-pair">
          <label className="adm-field">
            Starts
            <input type="datetime-local" name="startsAt" defaultValue={localTime(offer?.startsAt)} />
          </label>
          <label className="adm-field">
            Ends
            <input type="datetime-local" name="endsAt" defaultValue={localTime(offer?.endsAt)} />
          </label>
        </div>
        <p>Use Myanmar time. Leave either date blank for no time limit on that side.</p>
        <Toggle label="Active" value={offer?.active} />
      </Save>
    </Editor>
  );
}

function status(offer: Promotion, published: boolean, now: Date) {
  if (!offer.active) return "Paused";
  if (offer.endsAt && offer.endsAt <= now) return "Ended";
  if (!published) return "Draft";
  if (offer.startsAt && offer.startsAt > now) return "Scheduled";
  return "Live";
}

export default async function Promotions() {
  await requireUser();
  const [items, offers] = await Promise.all([
    prisma.product.findMany({ select: { id: true, name: true, published: true }, orderBy: { name: "asc" } }),
    prisma.promotion.findMany({ orderBy: { id: "desc" } }),
  ]);
  const now = new Date();
  return (
    <>
      <Heading title="Promotions" description="One discount per item, applied to all sizes and crusts.">
        {items.length > 0 && <PromotionEditor items={items} />}
      </Heading>
      <section className="adm-card">
        {!offers.length && (
          <Empty>
            {items.length ? "No promotions yet." : "Add a menu item before creating a promotion."}
          </Empty>
        )}
        {offers.map((offer) => {
          const item = items.find((item) => item.id === offer.productId);
          const label = status(offer, item?.published ?? false, now);
          return (
            <div key={offer.id} className="adm-list-row">
              <div className="adm-grow">
                <strong>{offer.title}</strong>
                <small>
                  {item?.name} · {offer.percent}% off
                </small>
              </div>
              <span className={label === "Live" ? "adm-chip" : "adm-chip muted"}>{label}</span>
              <div className="adm-actions">
                <PromotionEditor items={items} offer={offer} />
                <Remove id={offer.id} name={offer.title} action={removePromotion} />
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
