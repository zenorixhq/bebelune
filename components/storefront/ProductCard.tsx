"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/types/store";
import { calculateDiscountPercent, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const discount = calculateDiscountPercent(product.price, product.salePrice);
  const isOOS = !product.inStock || product.stockCount <= 0;
  const effectivePrice = product.salePrice ?? product.price;

  return (
    <article className="group bg-card border border-border rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/4.6] overflow-hidden bg-sand">
        <img
          src={product.images[0] || "/logo.jpg"}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isOOS ? (
          <span className="absolute top-3 left-3 bg-[#6B5E53] text-cream text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
            Out of Stock
          </span>
        ) : discount > 0 ? (
          <span className="absolute top-3 left-3 bg-espresso text-cream text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
            Save {discount}%
          </span>
        ) : product.isBestSeller ? (
          <span className="absolute top-3 left-3 bg-cream/95 text-espresso text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
            Bestseller
          </span>
        ) : product.isNewArrival ? (
          <span className="absolute top-3 left-3 bg-cream/95 text-espresso text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
            New
          </span>
        ) : null}
      </Link>

      <div className="p-3.5 sm:p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1 text-[11px] text-caramel-dark mb-1">
          <Star className="w-3 h-3 fill-caramel-dark" />
          <span>{product.rating.toFixed(1)}</span>
          <span className="text-taupe">({product.reviewCount})</span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-base sm:text-lg font-semibold leading-snug text-espresso group-hover:text-caramel-dark transition-colors line-clamp-1">
            {product.title}
          </h3>
        </Link>
        <p className="text-xs text-taupe mt-0.5 mb-3">{product.ageLabel}</p>

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-semibold text-sm sm:text-[15px] text-espresso">
              {formatPrice(effectivePrice)}
            </span>
            {product.salePrice && product.salePrice < product.price && (
              <span className="text-[11px] text-taupe line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          <button
            type="button"
            disabled={isOOS}
            onClick={() => {
              addItem(product, 1);
              openCart();
            }}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-sand text-espresso hover:bg-espresso hover:text-cream transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            {isOOS ? "Sold Out" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
