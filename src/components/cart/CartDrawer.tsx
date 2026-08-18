"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, X } from "lucide-react";
import { products } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { useStore } from "@/state/store-context";
import { QuantityStepper } from "./QuantityStepper";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQuantity, removeFromCart, hydrated } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  const items = cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId)! })).filter((item) => item.product);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  useEffect(() => {
    if (!cartOpen) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setCartOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button aria-label="Close bag" className="absolute inset-0 bg-[rgba(24,22,20,0.35)]" onClick={() => setCartOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-[0_20px_60px_rgba(24,22,20,0.14)]">
        <div className="flex h-16 items-center justify-between border-b border-border px-4 sm:px-6">
          <h2 className="display text-[24px]">Your bag</h2>
          <button ref={closeRef} onClick={() => setCartOpen(false)} className="focus-ring flex h-11 w-11 items-center justify-center" aria-label="Close bag"><X size={22} /></button>
        </div>
        {!hydrated ? <div className="p-6 text-sm text-text-secondary">Loading bag…</div> : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center"><h3 className="display text-[28px]">Your bag is empty.</h3><p className="mt-3 max-w-xs text-text-secondary">Explore AnkaraWears and find something you love.</p><Link href="/shop" onClick={() => setCartOpen(false)} className="primary-button focus-ring mt-6">Continue Shopping</Link></div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.size}`} className="grid grid-cols-[80px_1fr] gap-4 border-b border-border pb-6">
                    <Image src={item.product.images[0]} alt="" width={80} height={100} className="aspect-[4/5] rounded-[6px] object-cover" />
                    <div><div className="flex justify-between gap-3"><div><Link href={`/product/${item.product.slug}`} onClick={() => setCartOpen(false)} className="font-medium hover:underline">{item.product.name}</Link><p className="mt-1 text-sm text-text-secondary">Size {item.size}</p></div><button className="focus-ring flex h-11 w-11 shrink-0 items-center justify-center" onClick={() => removeFromCart(item.productId, item.size)} aria-label={`Remove ${item.product.name}`}><Trash2 size={18} /></button></div><div className="mt-3 flex items-end justify-between gap-3"><QuantityStepper value={item.quantity} onChange={(value) => updateQuantity(item.productId, item.size, value)} label={`Quantity for ${item.product.name}`} /><span className="text-sm font-semibold">{formatNaira(item.product.price * item.quantity)}</span></div></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-border p-4 sm:p-6"><div className="flex justify-between font-semibold"><span>Subtotal</span><span>{formatNaira(subtotal)}</span></div><p className="mt-2 text-xs text-text-secondary">Delivery is calculated after business delivery logic is supplied.</p><Link href="/checkout" onClick={() => setCartOpen(false)} className="primary-button focus-ring mt-5 w-full">Checkout</Link><Link href="/cart" onClick={() => setCartOpen(false)} className="focus-ring mt-3 block text-center text-sm font-medium underline">View full bag</Link></div>
          </>
        )}
      </aside>
    </div>
  );
}
