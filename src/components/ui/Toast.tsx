"use client";

import { useStore } from "@/state/store-context";

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-[6px] border border-border bg-surface px-4 py-3 text-sm shadow-[0_8px_30px_rgba(24,22,20,0.08)]">
      {toast.message}
    </div>
  );
}
