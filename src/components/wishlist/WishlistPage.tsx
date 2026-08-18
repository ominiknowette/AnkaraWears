"use client";

import Link from "next/link";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useStore } from "@/state/store-context";

export function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const saved = products.filter((product) => wishlist.includes(product.id));
  return <div className="container-page min-h-[65vh] py-12 lg:py-20"><h1 className="display text-[36px] sm:text-[48px]">Wishlist</h1>{!hydrated ? <p className="mt-8 text-text-secondary">Loading saved pieces…</p> : saved.length ? <div className="mt-10"><ProductGrid products={saved} /></div> : <div className="flex min-h-[420px] flex-col items-center justify-center text-center"><h2 className="display text-[28px]">No saved pieces yet.</h2><p className="mt-3 text-text-secondary">Tap the heart on any item to save it here.</p><Link href="/shop" className="primary-button focus-ring mt-6">Explore Shop</Link></div>}</div>;
}
