"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useStore } from "@/state/store-context";

const badges = { new: "New", "best-seller": "Best Seller", limited: "Limited" };

export function ProductCard({ product, onNavigate }: { product: Product; onNavigate?: () => void }) {
  const { wishlist, toggleWishlist, hydrated } = useStore();
  const saved = hydrated && wishlist.includes(product.id);
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-surface-soft">
        <Link href={`/product/${product.slug}`} onClick={onNavigate} className="focus-ring block h-full">
          <Image src={product.images[0]} alt={`${product.name} styled on a fashion model`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="object-cover transition-transform duration-250 ease-out group-hover:scale-[1.02]" />
        </Link>
        {product.status ? <span className="absolute left-3 top-3 rounded-[4px] bg-surface px-2 py-1 text-xs font-medium">{badges[product.status]}</span> : null}
        <button onClick={() => toggleWishlist(product.id)} className="focus-ring absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-surface/90 transition-transform active:scale-[1.08]" aria-label={`${saved ? "Remove" : "Save"} ${product.name} ${saved ? "from" : "to"} wishlist`}>
          <Heart size={20} fill={saved ? "currentColor" : "none"} className={saved ? "text-brand" : "text-text-primary"} />
        </button>
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="text-sm font-medium leading-5 sm:text-base"><Link href={`/product/${product.slug}`} onClick={onNavigate} className="focus-ring group-hover:underline">{product.name}</Link></h3>
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold sm:text-base"><span>{formatNaira(product.price)}</span>{product.compareAtPrice ? <span className="font-normal text-text-secondary line-through">{formatNaira(product.compareAtPrice)}</span> : null}</div>
      </div>
    </article>
  );
}
