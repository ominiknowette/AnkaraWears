import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/shop/ShopClient";
export const metadata: Metadata = { title: "Shop", description: "Shop AnkaraWears ready-to-wear pieces." };
export default function Page() { return <Suspense fallback={<div className="container-page min-h-[60vh] py-20">Loading shop…</div>}><ShopClient /></Suspense>; }
