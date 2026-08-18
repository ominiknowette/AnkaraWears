import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopClient } from "@/components/shop/ShopClient";
import { categoryNames, type Product } from "@/data/products";

const slugMap: Record<string, Product["category"]> = { ankara: "ankara", gowns: "gown", tops: "top", trousers: "trouser", skirts: "skirt" };
export function generateStaticParams() { return Object.keys(slugMap).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const category = slugMap[slug]; return category ? { title: categoryNames[category], description: `Shop AnkaraWears ${categoryNames[category].toLowerCase()}.` } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const category = slugMap[slug]; if (!category) notFound(); return <ShopClient fixedCategory={category} title={categoryNames[category]} />; }
