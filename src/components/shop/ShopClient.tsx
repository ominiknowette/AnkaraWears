"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";
import { products, type Product } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";

type Props = { fixedCategory?: Product["category"]; title?: string };
const categories: Array<[string, string]> = [["all", "All"], ["ankara", "Ankara"], ["gown", "Gowns"], ["top", "Tops"], ["trouser", "Trousers"], ["skirt", "Skirts"], ["bottoms", "Bottoms"]];

export function ShopClient({ fixedCategory, title = "Shop" }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const category = fixedCategory || searchParams.get("category") || "all";
  const size = searchParams.get("size") || "all";
  const sort = searchParams.get("sort") || "featured";

  const update = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all" || value === "featured") params.delete(key); else params.set(key, value);
    router.push(`${pathname}${params.size ? `?${params}` : ""}`);
  };

  const visible = useMemo(() => {
    let result = [...products];
    if (fixedCategory) result = result.filter((product) => product.category === fixedCategory);
    else if (category === "bottoms") result = result.filter((product) => product.category === "trouser" || product.category === "skirt");
    else if (category !== "all") result = result.filter((product) => product.category === category);
    if (size !== "all") result = result.filter((product) => product.sizes.some((entry) => entry.label === size && entry.available));
    if (sort === "newest") result.sort((a, b) => Number(b.status === "new") - Number(a.status === "new"));
    if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
    return result;
  }, [category, fixedCategory, size, sort]);

  const controls = <div className="space-y-6">
    {!fixedCategory && <label className="block"><span className="mb-2 block text-sm font-medium">Category</span><select className="field" value={category} onChange={(event) => update("category", event.target.value)}>{categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>}
    <label className="block"><span className="mb-2 block text-sm font-medium">Size</span><select className="field" value={size} onChange={(event) => update("size", event.target.value)}><option value="all">All sizes</option>{["S", "M", "L", "XL", "XXL"].map((value) => <option key={value}>{value}</option>)}</select></label>
    <label className="block"><span className="mb-2 block text-sm font-medium">Sort by</span><select className="field" value={sort} onChange={(event) => update("sort", event.target.value)}><option value="featured">Featured</option><option value="newest">Newest</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select></label>
  </div>;

  return (
    <div className="container-page py-12 lg:py-20">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-text-secondary"><Link href="/" className="hover:underline">Home</Link> / {title}</nav>
      <div className="mb-10 flex items-end justify-between gap-6"><div><h1 className="display text-[36px] leading-[1.1] sm:text-[48px]">{title}</h1><p className="mt-3 text-sm text-text-secondary">{visible.length} piece{visible.length === 1 ? "" : "s"}</p></div><button className="secondary-button focus-ring lg:hidden" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={18} /> Filter & sort</button></div>
      <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12"><aside className="hidden lg:block">{controls}</aside><div>{visible.length ? <ProductGrid products={visible} /> : <div className="py-24 text-center"><h2 className="display text-[28px]">No pieces match these filters.</h2><button className="text-link focus-ring mt-5 underline" onClick={() => router.push(pathname)}>Clear filters</button></div>}</div></div>
      {filtersOpen ? <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters"><button className="absolute inset-0 bg-[rgba(24,22,20,0.35)]" aria-label="Close filters" onClick={() => setFiltersOpen(false)} /><div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-[16px] bg-surface p-6"><div className="mb-8 flex items-center justify-between"><h2 className="display text-[28px]">Filter & sort</h2><button className="focus-ring flex h-11 w-11 items-center justify-center" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X size={22} /></button></div>{controls}<button className="primary-button focus-ring mt-8 w-full" onClick={() => setFiltersOpen(false)}>Show {visible.length} pieces</button></div></div> : null}
    </div>
  );
}
