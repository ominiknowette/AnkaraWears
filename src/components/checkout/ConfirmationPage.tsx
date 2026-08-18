"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { formatNaira } from "@/lib/format";
import { useStore } from "@/state/store-context";

type StoredOrder = { reference: string; subtotal: number; prototype: boolean; items: Array<{ name: string; size: string; quantity: number; price: number }> };

export function ConfirmationPage() {
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const { showToast } = useStore();
  const bankName = process.env.NEXT_PUBLIC_BANK_NAME || "[BANK NAME]";
  const accountNumber = process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER || "[ACCOUNT NUMBER]";
  const accountName = process.env.NEXT_PUBLIC_BANK_ACCOUNT_NAME || "[ACCOUNT NAME]";
  const whatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  useEffect(() => { try { const stored = window.sessionStorage.getItem("ankara-wears-latest-order"); setOrder(stored ? JSON.parse(stored) : null); } finally { setLoaded(true); } }, []);

  const message = useMemo(() => order ? [
    "Hello AnkaraWears, I have placed an order.", "", `Order: ${order.reference}`, "", "Items:",
    ...order.items.map((item) => `${item.quantity} × ${item.name}, Size ${item.size}`), "",
    `Subtotal: ${formatNaira(order.subtotal)}`, "Delivery: [DELIVERY FEE LOGIC REQUIRED]", "Total: [FINAL TOTAL REQUIRED]", "",
    "I have made payment and would like to confirm my order.",
  ].join("\n") : "", [order]);
  const whatsAppHref = whatsApp ? `https://wa.me/${whatsApp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` : null;
  const copy = async () => { if (!process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER) return; await navigator.clipboard.writeText(accountNumber); setCopied(true); showToast("Account number copied"); window.setTimeout(() => setCopied(false), 3000); };

  if (!loaded) return <div className="container-page min-h-[60vh] py-20 text-text-secondary">Loading order…</div>;
  if (!order) return <div className="container-page flex min-h-[65vh] flex-col items-center justify-center text-center"><h1 className="display text-[36px]">No recent order found.</h1><p className="mt-3 text-text-secondary">Temporary orders are stored only in this browser session.</p><Link href="/shop" className="primary-button focus-ring mt-6">Explore Shop</Link></div>;

  return <div className="container-page py-12 lg:py-20"><div className="mx-auto max-w-3xl"><p className="eyebrow text-success">Temporary reference created</p><h1 className="display mt-3 text-[36px] sm:text-[48px]">Complete your bank transfer</h1><p className="mt-4 leading-7 text-text-secondary">Your reference is <strong className="text-text-primary">{order.reference}</strong>. This frontend reference is not an official order record and payment has not been verified.</p><section className="mt-10 rounded-[10px] bg-surface p-6 sm:p-8"><p className="eyebrow text-brand">Bank transfer</p><dl className="mt-6 grid gap-5 sm:grid-cols-2"><div><dt className="text-sm text-text-secondary">Bank</dt><dd className="mt-1 font-semibold">{bankName}</dd></div><div><dt className="text-sm text-text-secondary">Account name</dt><dd className="mt-1 font-semibold">{accountName}</dd></div><div><dt className="text-sm text-text-secondary">Account number</dt><dd className="mt-1 font-semibold">{accountNumber}</dd></div><div><dt className="text-sm text-text-secondary">Amount to pay</dt><dd className="mt-1 font-semibold">[FINAL TOTAL REQUIRED AFTER DELIVERY FEE]</dd></div></dl><button onClick={copy} disabled={!process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER} className="secondary-button focus-ring mt-8"><>{copied ? <Check size={18} /> : <Copy size={18} />}{copied ? "Copied" : "Copy Account Number"}</></button>{!process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER ? <p className="mt-3 text-sm text-error">Confirmed bank details must be added before transfers can be accepted.</p> : null}</section><section className="mt-8 border-t border-border pt-8"><h2 className="display text-[28px]">After making payment</h2><p className="mt-3 text-sm leading-6 text-text-secondary">Send the order reference and item summary to AnkaraWears. This requests confirmation; it does not mark payment as verified.</p>{whatsAppHref ? <a href={whatsAppHref} target="_blank" rel="noreferrer" className="primary-button focus-ring mt-6 min-h-12">Confirm Payment on WhatsApp</a> : <><button disabled className="primary-button mt-6 min-h-12">Confirm Payment on WhatsApp</button><p className="mt-3 text-sm text-error">NEXT_PUBLIC_WHATSAPP_NUMBER is required to enable confirmation.</p></>}</section></div></div>;
}
