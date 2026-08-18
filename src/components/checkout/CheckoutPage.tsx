"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { generateTemporaryOrderReference } from "@/lib/order";
import { useStore } from "@/state/store-context";

type FormData = { fullName: string; phone: string; whatsapp: string; email: string; state: string; city: string; address: string; notes: string };
type Errors = Partial<Record<keyof FormData, string>>;
const initial: FormData = { fullName: "", phone: "", whatsapp: "", email: "", state: "", city: "", address: "", notes: "" };

export function CheckoutPage() {
  const router = useRouter();
  const { cart, hydrated, clearCart } = useStore();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const items = useMemo(() => cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId)! })).filter((item) => item.product), [cart]);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const setField = (key: keyof FormData, value: string) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })); };
  const validate = () => {
    const next: Errors = {};
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (!/^\+?[\d\s()-]{8,}$/.test(form.phone.trim())) next.phone = "Enter a valid phone number.";
    if (!form.state.trim()) next.state = "Enter your delivery state.";
    if (!form.city.trim()) next.city = "Enter your city.";
    if (!form.address.trim()) next.address = "Enter your delivery address.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate() || !items.length) return;
    setSubmitting(true);
    const reference = generateTemporaryOrderReference();
    const order = { reference, createdAt: new Date().toISOString(), customer: form, items: items.map(({ product, productId, size, quantity }) => ({ productId, name: product.name, price: product.price, size, quantity })), subtotal, delivery: null, total: null, prototype: true };
    window.sessionStorage.setItem("ankara-wears-latest-order", JSON.stringify(order));
    clearCart();
    router.push("/order/confirmation");
  };

  if (!hydrated) return <div className="container-page min-h-[60vh] py-20 text-text-secondary">Loading checkout…</div>;
  if (!items.length) return <div className="container-page flex min-h-[65vh] flex-col items-center justify-center text-center"><h1 className="display text-[36px]">There is nothing to check out.</h1><p className="mt-3 text-text-secondary">Add a piece to your bag before continuing.</p><Link href="/shop" className="primary-button focus-ring mt-6">Explore Shop</Link></div>;

  return (
    <div className="container-page py-12 lg:py-20">
      <h1 className="display text-[36px] sm:text-[48px]">Checkout</h1>
      <p className="mt-3 text-text-secondary">Guest checkout. No account is required.</p>
      <form onSubmit={submit} noValidate className="mt-10 grid gap-12 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-16">
        <div className="space-y-12">
          <fieldset><legend className="display mb-6 text-[28px]">1. Customer information</legend><div className="grid gap-4 sm:grid-cols-2"><Field label="Full name" name="fullName" value={form.fullName} error={errors.fullName} onChange={setField} autoComplete="name" /><Field label="Phone number" name="phone" value={form.phone} error={errors.phone} onChange={setField} type="tel" autoComplete="tel" /><Field label="WhatsApp number (if different)" name="whatsapp" value={form.whatsapp} error={errors.whatsapp} onChange={setField} type="tel" autoComplete="tel" /><Field label="Email (optional)" name="email" value={form.email} error={errors.email} onChange={setField} type="email" autoComplete="email" /></div></fieldset>
          <fieldset><legend className="display mb-6 text-[28px]">2. Delivery information</legend><div className="grid gap-4 sm:grid-cols-2"><Field label="State" name="state" value={form.state} error={errors.state} onChange={setField} autoComplete="address-level1" /><Field label="City" name="city" value={form.city} error={errors.city} onChange={setField} autoComplete="address-level2" /><div className="sm:col-span-2"><Field label="Delivery address" name="address" value={form.address} error={errors.address} onChange={setField} autoComplete="street-address" /></div><label className="block sm:col-span-2"><span className="mb-2 block text-sm font-medium">Delivery notes (optional)</span><textarea value={form.notes} onChange={(event) => setField("notes", event.target.value)} className="field min-h-24 resize-y" /></label></div><p className="mt-4 text-sm text-text-secondary">[DELIVERY FEE LOGIC REQUIRED]</p></fieldset>
          <section><h2 className="display text-[28px]">3. Payment instructions</h2><p className="mt-4 max-w-2xl text-sm leading-6 text-text-secondary">After placing this prototype order, you’ll see bank-transfer fields and a WhatsApp confirmation action. Payment is not automatically verified.</p></section>
        </div>
        <aside className="rounded-[10px] bg-surface p-6 lg:sticky lg:top-28"><h2 className="display text-[28px]">Order summary</h2><div className="mt-6 space-y-5">{items.map((item) => <div key={`${item.productId}-${item.size}`} className="grid grid-cols-[56px_1fr_auto] gap-3"><Image src={item.product.images[0]} alt="" width={56} height={70} className="aspect-[4/5] rounded-[4px] object-cover" /><div className="text-sm"><p className="font-medium">{item.product.name}</p><p className="mt-1 text-text-secondary">Size {item.size} · Qty {item.quantity}</p></div><span className="text-sm font-semibold">{formatNaira(item.product.price * item.quantity)}</span></div>)}</div><div className="mt-6 space-y-3 border-t border-border pt-5 text-sm"><div className="flex justify-between"><span>Subtotal</span><span className="font-semibold">{formatNaira(subtotal)}</span></div><div className="flex justify-between gap-4"><span>Delivery</span><span className="text-right text-text-secondary">To be confirmed</span></div><div className="flex justify-between gap-4 border-t border-border pt-4 text-base font-semibold"><span>Final total</span><span className="text-right">Pending delivery fee</span></div></div><button disabled={submitting} className="primary-button focus-ring mt-6 min-h-12 w-full">{submitting ? "Creating reference…" : "Place Order"}</button><p className="mt-3 text-xs leading-5 text-text-secondary">This creates a temporary client-side reference only. It is not a confirmed or paid order.</p></aside>
      </form>
    </div>
  );
}

function Field({ label, name, value, error, onChange, type = "text", autoComplete }: { label: string; name: keyof FormData; value: string; error?: string; onChange: (key: keyof FormData, value: string) => void; type?: string; autoComplete?: string }) {
  const errorId = `${name}-error`;
  return <label className="block"><span className="mb-2 block text-sm font-medium">{label}</span><input className="field" name={name} value={value} onChange={(event) => onChange(name, event.target.value)} type={type} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />{error ? <span id={errorId} className="mt-1 block text-sm text-error">{error}</span> : null}</label>;
}
