"use client";

import { useFormStatus } from "react-dom";

export function Submit({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="w-full rounded-xl flex items-center justify-center gap-2 bg-[#076340] hover:bg-[#065536] p-3 font-semibold text-white disabled:opacity-60"
    >
      {pending ? "Signing in…" : children}
    </button>
  );
}
