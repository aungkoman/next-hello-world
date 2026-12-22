"use client";

import { Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";

type Option = { id: number; size: string; crust: string; price?: number };

export function PriceOptions({ options, price }: { options: Option[]; price?: number }) {
  const [rows, setRows] = useState(options);
  const nextId = useRef(0);
  return (
    <section className="adm-card adm-stack">
      <h2>Pricing</h2>
      {rows.length ? (
        <p>
          The lowest option price will appear on the menu. Each size and crust combination must be unique.
        </p>
      ) : (
        <label className="adm-field">
          Price (MMK)
          <input type="number" min={1} max={999999999} defaultValue={price} name="price" required />
        </label>
      )}
      {rows.map((row) => (
        <div className="adm-variant" key={row.id}>
          <label className="adm-field">
            Size
            <input name="size" defaultValue={row.size} required maxLength={50} placeholder="Medium" />
          </label>
          <label className="adm-field">
            Crust
            <input name="crust" defaultValue={row.crust} maxLength={50} placeholder="Optional" />
          </label>
          <label className="adm-field">
            Price (MMK)
            <input name="amount" type="number" defaultValue={row.price} min={1} max={999999999} required />
          </label>
          <button
            type="button"
            className="adm-icon danger"
            aria-label="Remove option"
            onClick={() => setRows(rows.filter((other) => row.id !== other.id))}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button
        className="adm-btn secondary"
        type="button"
        disabled={rows.length >= 50}
        onClick={() => setRows([...rows, { id: --nextId.current, size: "", crust: "" }])}
      >
        <Plus size={16} />
        Add size or crust option
      </button>
    </section>
  );
}
