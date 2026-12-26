"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { storeConfig } from "@/config/store.config";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-espresso text-cream pt-16 pb-8">
      <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-cream/15">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <img
              src="/logo.jpg"
              alt="bebelune"
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="font-serif text-2xl font-semibold">bebelune</span>
          </div>
          <p className="text-sm text-cream/75 max-w-xs leading-relaxed">
            {storeConfig.meta.description}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-caramel mb-4">
            Shop
          </h4>
          <ul className="space-y-2.5 text-sm text-cream/80">
            <li><Link href="/products?category=new-arrivals" className="hover:text-caramel">New Arrivals</Link></li>
            <li><Link href="/products?category=newborn" className="hover:text-caramel">Newborn Essentials</Link></li>
            <li><Link href="/products?category=baby-girl" className="hover:text-caramel">Baby Girl</Link></li>
            <li><Link href="/products?category=baby-boy" className="hover:text-caramel">Baby Boy</Link></li>
            <li><Link href="/products?category=dresses-outfits" className="hover:text-caramel">Dresses &amp; Outfits</Link></li>
            <li><Link href="/products?category=rompers" className="hover:text-caramel">Rompers &amp; Onesies</Link></li>
            <li><Link href="/products?category=accessories" className="hover:text-caramel">Accessories</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-caramel mb-4">
            Care &amp; Help
          </h4>
          <ul className="space-y-2.5 text-sm text-cream/80">
            <li><Link href="/#our-story" className="hover:text-caramel">Our Philosophy</Link></li>
            <li><Link href="/checkout" className="hover:text-caramel">Checkout</Link></li>
            <li><Link href="/products" className="hover:text-caramel">Shipping &amp; Exchanges</Link></li>
            <li><Link href="/admin" className="hover:text-caramel">Admin Panel</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-caramel mb-4">
            Contact
          </h4>
          <ul className="space-y-2.5 text-sm text-cream/80">
            <li>{storeConfig.brand.contact.email}</li>
            <li>{storeConfig.brand.contact.phone}</li>
            <li>{storeConfig.brand.contact.address}</li>
            <li className="text-cream/60 text-xs pt-1">{storeConfig.brand.contact.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-cream/65">
        <span>&copy; 2026 bebelune. All rights reserved.</span>
        <span>Made for little moments</span>
      </div>
    </footer>
  );
}
