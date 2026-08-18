"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, open]);
  if (!open) return null;
  const results = query.trim().length > 1
    ? products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()))
    : [];
  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-background" role="dialog" aria-modal="true" aria-label="Search products">
      <div className="container-page py-4 sm:py-8">
        <div className="flex items-center gap-3 border-b border-text-primary pb-3">
          <Search size={22} />
          <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-lg outline-none" placeholder="Search by piece or category" aria-label="Search products" />
          <button className="focus-ring flex h-11 w-11 items-center justify-center" onClick={onClose} aria-label="Close search"><X size={22} /></button>
        </div>
        <p className="mt-6 text-sm text-text-secondary">{query.length > 1 ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Type at least two characters to search."}</p>
        {query.length > 1 && results.length === 0 ? <p className="display mt-20 text-center text-[28px]">No matching pieces found.</p> : null}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">{results.map((product) => <ProductCard key={product.id} product={product} onNavigate={onClose} />)}</div>
      </div>
    </div>
  );
}
