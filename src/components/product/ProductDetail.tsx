"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Heart, Minus, Plus, X } from "lucide-react";
import type { Product, ProductSize } from "@/data/products";
import { categoryNames } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useStore } from "@/state/store-context";

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist, hydrated } = useStore();
  const [size, setSize] = useState<ProductSize["label"] | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const saved = hydrated && wishlist.includes(product.id);

  useEffect(() => {
    if (!guideOpen) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setGuideOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [guideOpen]);

  const add = () => {
    if (!size) { setError("Please select a size before adding this item to your bag."); return; }
    setError("");
    addToCart({ productId: product.id, size, quantity });
  };

  return (
    <div className="container-page py-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-secondary"><Link href="/">Home</Link> / <Link href={`/category/${product.category === "gown" ? "gowns" : `${product.category}s`}`}>{categoryNames[product.category]}</Link> / <span>{product.name}</span></nav>
      <div className="grid gap-10 lg:grid-cols-[1.12fr_.88fr] lg:gap-16 xl:gap-20">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-surface-soft"><Image src={product.images[activeImage]} alt={`${product.name}, view ${activeImage + 1}`} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" /></div>
          {product.images.length > 1 ? <div className="mt-4 flex gap-3">{product.images.map((image, index) => <button key={image} onClick={() => setActiveImage(index)} className={`focus-ring relative aspect-[4/5] w-16 overflow-hidden rounded-[4px] border ${activeImage === index ? "border-text-primary" : "border-transparent"}`} aria-label={`View image ${index + 1}`}><Image src={image} alt="" fill sizes="64px" className="object-cover" /></button>)}</div> : null}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          {product.status ? <p className="eyebrow text-brand">{product.status === "best-seller" ? "Best seller" : product.status}</p> : null}
          <h1 className="display mt-3 text-[36px] leading-[1.1] lg:text-[48px]">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3 text-lg font-semibold"><span>{formatNaira(product.price)}</span>{product.compareAtPrice ? <span className="font-normal text-text-secondary line-through">{formatNaira(product.compareAtPrice)}</span> : null}</div>
          <p className="mt-6 leading-7 text-text-secondary">{product.description}</p>

          <div className="mt-8 flex items-center justify-between"><h2 className="text-sm font-semibold">Select size</h2><button onClick={() => setGuideOpen(true)} className="focus-ring text-sm font-medium underline">Size guide</button></div>
          <div className="mt-3 flex flex-wrap gap-2">{product.sizes.map((entry) => <button key={entry.label} disabled={!entry.available} onClick={() => { setSize(entry.label); setError(""); }} className={`focus-ring relative flex h-12 min-w-12 items-center justify-center rounded-[6px] border text-sm font-medium ${size === entry.label ? "border-text-primary bg-text-primary text-white" : "border-border bg-surface"} disabled:cursor-not-allowed disabled:text-text-secondary disabled:opacity-50`} aria-pressed={size === entry.label}>{entry.label}{!entry.available ? <span className="absolute h-px w-8 -rotate-45 bg-text-secondary" /> : null}</button>)}</div>
          {error ? <p className="mt-3 text-sm text-error" role="alert">{error}</p> : null}

          <div className="mt-8 flex items-end gap-4"><div><span className="mb-2 block text-sm font-medium">Quantity</span><div className="inline-flex items-center rounded-[6px] border border-border"><button className="focus-ring flex h-12 w-11 items-center justify-center disabled:opacity-40" disabled={quantity === 1} onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={16} /></button><span className="w-8 text-center text-sm">{quantity}</span><button className="focus-ring flex h-12 w-11 items-center justify-center" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={16} /></button></div></div><button onClick={add} disabled={!size} className="primary-button focus-ring h-12 flex-1">Add to bag</button></div>
          <button onClick={() => toggleWishlist(product.id)} className="secondary-button focus-ring mt-3 w-full"><Heart size={18} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved to wishlist" : "Save to wishlist"}</button>

          <div className="mt-10 divide-y divide-border border-y border-border">
            <Detail title="Product details">{product.details}</Detail>
            <Detail title="Size & fit">{product.fit}</Detail>
            <Detail title="Delivery information">[DELIVERY FEE LOGIC REQUIRED]</Detail>
          </div>
        </div>
      </div>

      {guideOpen ? <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="size-guide-title"><button className="absolute inset-0 bg-[rgba(24,22,20,0.35)]" aria-label="Close size guide" onClick={() => setGuideOpen(false)} /><div className="relative w-full max-w-lg rounded-[10px] bg-surface p-6 shadow-[0_20px_60px_rgba(24,22,20,0.14)] sm:p-8"><div className="flex items-center justify-between"><h2 id="size-guide-title" className="display text-[28px]">Size guide</h2><button ref={closeRef} onClick={() => setGuideOpen(false)} className="focus-ring flex h-11 w-11 items-center justify-center" aria-label="Close size guide"><X size={22} /></button></div><p className="mt-6 border border-border bg-surface-soft p-4 text-sm leading-6">[SIZE GUIDE DATA REQUIRED FROM BUSINESS OWNER]</p><p className="mt-4 text-sm leading-6 text-text-secondary">Measurements are intentionally not estimated. Contact AnkaraWears for help choosing a prototype size.</p></div></div> : null}
    </div>
  );
}

function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return <details className="group py-5" open><summary className="focus-ring flex cursor-pointer list-none items-center justify-between font-medium">{title}<ChevronDown size={18} className="transition-transform group-open:rotate-180" /></summary><p className="mt-3 pr-8 text-sm leading-6 text-text-secondary">{children}</p></details>;
}
