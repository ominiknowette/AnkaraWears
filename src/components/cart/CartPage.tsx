"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { products } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useStore } from "@/state/store-context";
import { QuantityStepper } from "./QuantityStepper";

export function CartPage() {
  const { cart, hydrated, updateQuantity, removeFromCart } = useStore();
  const items = cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId)! })).filter((item) => item.product);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  if (!hydrated) return <div className="container-page min-h-[60vh] py-20 text-text-secondary">Loading bag…</div>;
  if (!items.length) return <div className="container-page flex min-h-[65vh] flex-col items-center justify-center text-center"><h1 className="display text-[36px]">Your bag is empty.</h1><p className="mt-3 text-text-secondary">Explore AnkaraWears and find something you love.</p><Link href="/shop" className="primary-button focus-ring mt-6">Continue Shopping</Link></div>;
  return <div className="container-page py-12 lg:py-20"><h1 className="display text-[36px] sm:text-[48px]">Your bag</h1><div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px] lg:items-start"><div className="divide-y divide-border border-y border-border">{items.map((item) => <div key={`${item.productId}-${item.size}`} className="grid grid-cols-[96px_1fr] gap-4 py-6 sm:grid-cols-[128px_1fr] sm:gap-6"><Image src={item.product.images[0]} alt="" width={128} height={160} className="aspect-[4/5] rounded-[6px] object-cover" /><div className="flex min-w-0 flex-col justify-between"><div className="flex justify-between gap-3"><div><Link href={`/product/${item.product.slug}`} className="font-medium hover:underline">{item.product.name}</Link><p className="mt-1 text-sm text-text-secondary">Size {item.size}</p><p className="mt-2 text-sm font-semibold">{formatNaira(item.product.price)}</p></div><button className="focus-ring flex h-11 w-11 shrink-0 items-center justify-center" onClick={() => removeFromCart(item.productId, item.size)} aria-label={`Remove ${item.product.name}`}><Trash2 size={18} /></button></div><div className="mt-4 flex flex-wrap items-end justify-between gap-3"><QuantityStepper value={item.quantity} onChange={(value) => updateQuantity(item.productId, item.size, value)} label={`Quantity for ${item.product.name}`} /><span className="font-semibold">{formatNaira(item.product.price * item.quantity)}</span></div></div></div>)}</div><aside className="rounded-[10px] bg-surface p-6 lg:sticky lg:top-28"><h2 className="display text-[28px]">Summary</h2><div className="mt-6 space-y-4 text-sm"><div className="flex justify-between"><span>Subtotal</span><span className="font-semibold">{formatNaira(subtotal)}</span></div><div className="flex justify-between"><span>Delivery</span><span className="text-right text-text-secondary">[FEE LOGIC REQUIRED]</span></div><div className="flex justify-between border-t border-border pt-4 text-base font-semibold"><span>Total before delivery</span><span>{formatNaira(subtotal)}</span></div></div><Link href="/checkout" className="primary-button focus-ring mt-6 w-full">Continue to checkout</Link></aside></div></div>;
}
