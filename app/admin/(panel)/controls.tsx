"use client";

import { Check, LoaderCircle, Pencil, Plus, Trash2, Upload, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, useTransition, type ReactNode } from "react";

export type Mutation = (data: FormData) => Promise<{ error?: string }>;
const Toast = createContext<(message: string) => void>(() => {});
const Close = createContext<(() => void) | null>(null);

export function Notifications({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function notify(text: string) {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 3000);
  }
  return (
    <Toast.Provider value={notify}>
      {children}
      <div role="status" className="adm-toast">
        {message && (
          <span>
            <Check size={17} />
            {message}
          </span>
        )}
      </div>
    </Toast.Provider>
  );
}

export function Editor({
  title,
  edit = false,
  children,
}: {
  title: string;
  edit?: boolean;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        title={title}
        aria-label={title}
        className={edit ? "adm-icon" : "adm-btn"}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {edit ? (
          <Pencil size={16} />
        ) : (
          <>
            <Plus size={17} />
            {title}
          </>
        )}
      </button>
      <dialog ref={dialog} aria-label={title} onClose={() => setOpen(false)}>
        <div className="adm-row adm-dialog-header">
          <h2>{title}</h2>
          <button
            type="button"
            className="adm-icon"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        <Close.Provider value={() => dialog.current?.close()}>{open && children}</Close.Provider>
      </dialog>
    </>
  );
}

type SaveProps = {
  action: Mutation;
  children: ReactNode;
  message: string;
  submit?: string;
  returnTo?: string;
};

export function Save({ action, children, message, submit = "Save changes", returnTo }: SaveProps) {
  const notify = useContext(Toast);
  const close = useContext(Close);
  const router = useRouter();
  const [pending, run] = useTransition();
  const [error, setError] = useState("");
  return (
    <form
      className="adm-form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setError("");
        run(async () => {
          const result = await action(data);
          if (result.error) {
            setError(result.error);
            return;
          }
          close?.();
          notify(message);
          if (returnTo) router.push(returnTo);
        });
      }}
    >
      {children}
      {error && (
        <div role="alert" className="adm-error">
          {error}
        </div>
      )}
      <div className="adm-end">
        {close && (
          <button type="button" className="adm-btn secondary" onClick={close}>
            Cancel
          </button>
        )}
        {returnTo && (
          <Link href={returnTo} className="adm-btn secondary">
            Cancel
          </Link>
        )}
        <button type="submit" className="adm-btn" disabled={pending}>
          {pending ? <LoaderCircle className="adm-spinner" size={16} /> : <Check size={16} />}
          {submit}
        </button>
      </div>
    </form>
  );
}

export function Remove({ id, name, action }: { id: string | number; name: string; action: Mutation }) {
  const notify = useContext(Toast);
  const [pending, run] = useTransition();
  return (
    <button
      type="button"
      title={`Delete ${name}`}
      aria-label={`Delete ${name}`}
      disabled={pending}
      className="adm-icon danger"
      onClick={() => {
        if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return;
        const data = new FormData();
        data.set("id", String(id));
        run(async () => {
          const result = await action(data);
          if (result.error) window.alert(result.error);
          else notify("Deleted successfully");
        });
      }}
    >
      <Trash2 size={16} />
    </button>
  );
}

export function Photo({
  src,
  label = "Photo",
  required = false,
}: {
  src?: string | null;
  label?: string;
  required?: boolean;
}) {
  const [url, setUrl] = useState("");
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  const preview = url || src;
  return (
    <label className="adm-field">
      {label}
      <span className="adm-upload">
        {preview ? <Image alt="" src={preview} width={72} height={64} unoptimized /> : <Upload size={22} />}
        <span>
          {preview ? "Replace image" : "Upload image"}
          <small>JPEG, PNG or WebP · 5 MB max</small>
        </span>
        <input
          type="file"
          name="image"
          accept="image/jpeg,image/png,image/webp"
          required={required && !src}
          onChange={(event) => {
            const file = event.target.files?.[0];
            setUrl(file ? URL.createObjectURL(file) : "");
          }}
        />
      </span>
    </label>
  );
}
