"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, Heart } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/products?category=new-arrivals", label: "New Arrivals" },
  { href: "/products?category=newborn", label: "Newborn" },
  { href: "/products?category=baby-girl", label: "Baby Girl" },
  { href: "/products?category=baby-boy", label: "Baby Boy" },
  { href: "/products?category=dresses-outfits", label: "Dresses & Outfits" },
  { href: "/products?category=rompers", label: "Rompers" },
  { href: "/products?category=accessories", label: "Accessories" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAdmin = pathname?.startsWith("/admin");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useCartStore((s) => s.wishlist.length);
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdmin) return null;

  const isTransparent = isHome && !scrolled;

  return (
    <header
      className={cn(
        "z-40 w-full transition-all duration-300",
        isHome
          ? cn(
              "fixed left-0 right-0",
              scrolled
                ? "top-0 bg-cream/95 backdrop-blur-md border-b border-border text-espresso"
                : "top-[32px] sm:top-[34px] bg-transparent border-b border-transparent text-cream"
            )
          : "sticky top-0 bg-cream/95 backdrop-blur-md border-b border-border text-espresso"
      )}
    >
      <div className="container flex items-center justify-between h-[72px] gap-4">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden p-1.5"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/logo.jpg"
            alt="bebelune"
            className="w-10 h-10 rounded-full object-cover border border-border/60"
          />
          <span className="font-serif text-2xl font-semibold tracking-wide">
            bebelune
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium hover:text-caramel-dark transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/products"
            className="relative p-2 rounded-full hover:bg-sand/20 transition-colors hidden sm:inline-flex"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 text-[10px] font-semibold bg-caramel text-espresso-dark w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors",
              isTransparent ? "hover:bg-cream/15" : "hover:bg-sand"
            )}
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="w-5 h-5" />
            <span
              className={cn(
                "text-xs font-semibold min-w-[20px] h-5 px-1.5 rounded-full inline-flex items-center justify-center",
                isTransparent ? "bg-cream text-espresso" : "bg-espresso text-cream"
              )}
            >
              {totalCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream text-espresso border-b border-border px-5 py-4 space-y-3">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium py-1"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setMenuOpen(false)}
            className="block text-xs uppercase tracking-widest text-taupe pt-2 border-t border-border"
          >
            Admin Panel
          </Link>
        </div>
      )}
    </header>
  );
}
