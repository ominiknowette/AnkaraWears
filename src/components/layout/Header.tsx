"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/state/store-context";
import { SearchOverlay } from "./SearchOverlay";

const desktopLinks = [
  ["New In", "/shop?sort=newest"], ["Shop", "/shop"], ["Ankara", "/category/ankara"],
  ["Gowns", "/category/gowns"], ["Tops", "/category/tops"], ["Bottoms", "/shop?category=bottoms"],
];
const mobileLinks = [
  ...desktopLinks.slice(0, 5), ["Trousers", "/category/trousers"], ["Skirts", "/category/skirts"], ["Contact", "/contact"],
];

function Count({ value }: { value: number }) {
  if (!value) return null;
  return <span className="absolute -right-2 -top-2 min-w-4 rounded-full bg-text-primary px-1 text-center text-[12px] leading-4 text-white">{value > 99 ? "99+" : value}</span>;
}

export function Header() {
  const { cartCount, wishlistCount, setCartOpen, hydrated } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={`sticky top-0 z-40 h-16 bg-background transition-colors lg:h-[72px] ${scrolled ? "border-b border-border" : "border-b border-transparent"}`}>
        <div className="container-page flex h-full items-center lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <button className="focus-ring flex h-11 w-11 items-center justify-start lg:hidden" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu size={22} /></button>
          <Link href="/" className="display focus-ring min-w-0 flex-1 text-center text-[22px] lg:justify-self-start lg:text-left lg:text-[24px]">AnkaraWears</Link>
          <nav aria-label="Main navigation" className="hidden justify-self-center lg:flex lg:gap-6 xl:gap-8">
            {desktopLinks.map(([label, href]) => <Link key={label} href={href} className="focus-ring text-sm font-medium hover:text-brand">{label}</Link>)}
          </nav>
          <div className="flex items-center justify-self-end gap-1 sm:gap-2">
            <button className="focus-ring flex h-11 w-10 items-center justify-center" aria-label="Search" onClick={() => setSearchOpen(true)}><Search size={20} /></button>
            <Link href="/wishlist" className="focus-ring relative flex h-11 w-10 items-center justify-center" aria-label={`Wishlist${hydrated ? `, ${wishlistCount} items` : ""}`}><Heart size={20} /><Count value={hydrated ? wishlistCount : 0} /></Link>
            <button className="focus-ring relative flex h-11 w-10 items-center justify-center" aria-label={`Open bag${hydrated ? `, ${cartCount} items` : ""}`} onClick={() => setCartOpen(true)}><ShoppingBag size={20} /><Count value={hydrated ? cartCount : 0} /></button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button className="absolute inset-0 bg-[rgba(24,22,20,0.35)]" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <div className="relative h-full w-[min(88vw,380px)] bg-surface p-6 shadow-[0_20px_60px_rgba(24,22,20,0.14)]">
            <div className="mb-10 flex items-center justify-between">
              <span className="display text-[24px]">AnkaraWears</span>
              <button ref={closeRef} className="focus-ring flex h-11 w-11 items-center justify-center" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X size={22} /></button>
            </div>
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {mobileLinks.map(([label, href]) => <Link key={label} href={href} onClick={() => setMenuOpen(false)} className="focus-ring border-b border-border py-4 text-lg font-medium">{label}</Link>)}
              <Link href="/wishlist" onClick={() => setMenuOpen(false)} className="focus-ring flex items-center gap-3 border-b border-border py-4 text-lg font-medium"><Heart size={20} /> Wishlist</Link>
            </nav>
          </div>
        </div>
      )}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
