import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { ReactNode } from "react";

export function Heading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="adm-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </header>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="adm-empty">{children}</p>;
}

export function Thumbnail({ image }: { image?: string | null }) {
  return image ? (
    <Image src={image} alt="" width={64} height={52} unoptimized className="adm-thumb" />
  ) : (
    <span className="adm-thumb">
      <ImageIcon size={18} />
    </span>
  );
}

export function RecordId({ id }: { id?: number }) {
  return id ? <input type="hidden" name="id" value={id} /> : null;
}

export function Position({ value = 0 }: { value?: number }) {
  return (
    <label className="adm-field">
      Display order
      <input type="number" min="0" max="99999" name="sortOrder" defaultValue={value} required />
    </label>
  );
}

export function Bilingual({
  label = "Name",
  name = "name",
  value,
  myanmar,
  required = true,
}: {
  label?: string;
  name?: string;
  value?: string;
  myanmar?: string;
  required?: boolean;
}) {
  return (
    <div className="adm-pair">
      <label className="adm-field">
        {label} (English)
        <input name={name} required={required} defaultValue={value} maxLength={120} />
      </label>
      <label className="adm-field">
        {label} (Myanmar)
        <input name={name + "My"} lang="my" defaultValue={myanmar} maxLength={120} />
      </label>
    </div>
  );
}

export function Toggle({
  label,
  name = "active",
  value = true,
}: {
  label: string;
  name?: string;
  value?: boolean;
}) {
  return (
    <label className="adm-check">
      <input type="checkbox" name={name} defaultChecked={value} />
      {label}
    </label>
  );
}

export function ProductSelect({
  items,
  selected,
  optional = false,
}: {
  items: { id: number; name: string; published: boolean }[];
  selected?: number | null;
  optional?: boolean;
}) {
  return (
    <label className="adm-field">
      Linked item
      <select aria-label="Linked item" name="productId" defaultValue={selected ?? ""} required={!optional}>
        <option value="">{optional ? "No link" : "Choose an item"}</option>
        {items.map(({ id, name, published }) => (
          <option key={id} value={id}>
            {name}
            {!published && " (Draft)"}
          </option>
        ))}
      </select>
    </label>
  );
}
