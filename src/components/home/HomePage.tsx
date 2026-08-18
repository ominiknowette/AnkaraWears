import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";

const shortcuts = [
  ["Ankara", "/category/ankara", "/images/amara.jpg"], ["Gowns", "/category/gowns", "/images/dara.jpg"],
  ["Tops", "/category/tops", "/images/naya.jpg"], ["Trousers", "/category/trousers", "/images/imani.jpg"],
  ["Skirts", "/category/skirts", "/images/teni.jpg"], ["New In", "/shop?sort=newest", "/images/hero.jpg"],
];
const categories = [
  ["Ankara", "/category/ankara", "/images/amara.jpg"], ["Gowns", "/category/gowns", "/images/dara.jpg"],
  ["Tops", "/category/tops", "/images/naya.jpg"], ["Bottoms", "/shop?category=bottoms", "/images/imani.jpg"],
];

function SectionHeading({ eyebrow, title, href }: { eyebrow: string; title: string; href?: string }) {
  return <div className="mb-8 flex items-end justify-between gap-6 lg:mb-10"><div><p className="eyebrow text-brand">{eyebrow}</p><h2 className="display mt-3 text-[30px] leading-[1.1] sm:text-[36px]">{title}</h2></div>{href ? <Link href={href} className="text-link focus-ring hidden text-sm sm:inline-flex">View all <ArrowRight size={16} /></Link> : null}</div>;
}

export function HomePage() {
  const whatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const whatsAppHref = whatsApp ? `https://wa.me/${whatsApp.replace(/\D/g, "")}` : "/contact";
  return (
    <>
      <section className="container-page pb-16 pt-6 lg:pb-24 lg:pt-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-12">
          <div className="flex flex-col justify-center py-8 lg:py-16">
            <p className="eyebrow text-brand">New collection</p>
            <h1 className="display mt-4 max-w-xl text-balance text-[40px] leading-none sm:text-[48px] lg:text-[64px]">Made for the way you show up.</h1>
            <p className="mt-6 max-w-lg text-[17px] leading-[1.6] text-text-secondary lg:text-lg">Ready-to-wear pieces designed for everyday confidence.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6"><Link href="/shop?sort=newest" className="primary-button focus-ring min-h-12 px-6">Shop New Arrivals</Link><Link href="/shop" className="text-link focus-ring">Explore collection <ArrowRight size={18} /></Link></div>
          </div>
          <div className="relative min-h-[500px] overflow-hidden rounded-[10px] bg-surface-soft sm:min-h-[620px] lg:min-h-[680px]"><Image src="/images/hero.jpg" alt="Model wearing a vivid Ankara gown in an editorial setting" fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-center" /></div>
        </div>
      </section>

      <nav aria-label="Shop by shortcut" className="border-y border-border bg-surface py-6">
        <div className="container-page flex gap-5 overflow-x-auto sm:justify-between lg:gap-8">
          {shortcuts.map(([label, href, image]) => <Link key={label} href={href} className="focus-ring group flex min-w-[72px] flex-col items-center gap-2 text-center text-xs font-medium sm:text-sm"><span className="relative block h-16 w-16 overflow-hidden rounded-full sm:h-20 sm:w-20" style={{ position: "relative" }}><Image src={image} alt="" fill sizes="80px" className="object-cover transition-transform duration-250 group-hover:scale-[1.02]" /></span>{label}</Link>)}
        </div>
      </nav>

      <section className="bg-surface py-16 lg:py-24"><div className="container-page"><SectionHeading eyebrow="Find your shape" title="Shop by category" /><div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">{categories.map(([label, href, image]) => <Link key={label} href={href} className="focus-ring group"><div className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-surface-soft"><Image src={image} alt={`${label} collection`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-250 group-hover:scale-[1.02]" /></div><div className="mt-4 flex items-center justify-between gap-2"><h3 className="display text-[22px] sm:text-[28px]">{label}</h3><ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" /></div></Link>)}</div></div></section>

      <section className="py-16 lg:py-24"><div className="container-page"><SectionHeading eyebrow="Just in" title="New arrivals" href="/shop?sort=newest" /><ProductGrid products={products.filter((product) => product.status === "new").slice(0, 4)} /></div></section>

      <section className="bg-surface-soft py-16 lg:py-24"><div className="container-page grid items-center gap-10 lg:grid-cols-[1.12fr_.88fr] lg:gap-20"><div className="relative aspect-[4/5] overflow-hidden rounded-[10px]"><Image src="/images/dara.jpg" alt="Model in a flowing print dress against an earthy setting" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" /></div><div><p className="eyebrow text-brand">The everyday statement</p><h2 className="display mt-4 text-[36px] leading-[1.05] sm:text-[48px]">Print, cut, and confidence in balance.</h2><p className="mt-6 max-w-lg leading-7 text-text-secondary">Expressive pieces made easy to wear—from a clear morning plan to the last stop of the day.</p><Link href="/category/ankara" className="text-link focus-ring mt-8">Explore Ankara <ArrowRight size={18} /></Link></div></div></section>

      <section className="py-16 lg:py-24"><div className="container-page"><SectionHeading eyebrow="Most reached for" title="Best sellers" href="/shop?sort=featured" /><ProductGrid products={products.filter((product) => product.status === "best-seller").slice(0, 4)} /></div></section>

      <section className="border-y border-border bg-surface py-12"><div className="container-page grid gap-8 md:grid-cols-3 md:gap-12"><div><h2 className="font-semibold">Nationwide delivery</h2><p className="mt-2 text-sm leading-6 text-text-secondary">Delivery coverage and fees require business confirmation.</p></div><div><h2 className="font-semibold">Ready-to-wear</h2><p className="mt-2 text-sm leading-6 text-text-secondary">Choose from available prototype sizes. Live inventory will follow.</p></div><div><h2 className="font-semibold">WhatsApp support</h2><p className="mt-2 text-sm leading-6 text-text-secondary">Support hours and response policy require business confirmation.</p></div></div></section>

      <section className="bg-brand py-16 text-white lg:py-20"><div className="container-page flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><p className="eyebrow text-white/70">A little help</p><h2 className="display mt-3 max-w-xl text-[36px] leading-[1.05] sm:text-[48px]">Need help choosing a size?</h2><p className="mt-5 max-w-xl text-white/75">Questions about availability or delivery? Chat with AnkaraWears directly.</p></div><Link href={whatsAppHref} target={whatsApp ? "_blank" : undefined} className="secondary-button focus-ring min-h-12 shrink-0 border-white text-white hover:bg-white hover:text-brand">Chat on WhatsApp</Link></div></section>
    </>
  );
}
