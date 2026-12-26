"use client";

import Link from "next/link";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/lib/utils";
import { storeConfig } from "@/config/store.config";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const remaining = Math.max(0, storeConfig.commerce.freeShippingThreshold - subtotal);
  const progress = Math.min(
    100,
    (subtotal / storeConfig.commerce.freeShippingThreshold) * 100
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-espresso-dark/45 backdrop-blur-[2px]"
        onClick={closeCart}
      />
      <aside className="relative w-full max-w-md bg-cream h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-espresso" />
            <h3 className="font-serif text-2xl font-medium">Your Bag</h3>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1 text-taupe hover:text-espresso"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="px-5 py-3 bg-sand/70 border-b border-border text-xs">
          {remaining > 0 ? (
            <p className="text-espresso mb-1.5">
              Add <strong>{formatPrice(remaining)}</strong> more for free shipping!
            </p>
          ) : (
            <p className="text-espresso font-medium mb-1.5">
              You&apos;ve unlocked complimentary shipping!
            </p>
          )}
          <div className="h-1.5 w-full bg-cream rounded-full overflow-hidden">
            <div
              className="h-full bg-caramel-dark transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="text-taupe mb-4">Your bag is currently empty.</p>
              <Link
                href="/products"
                onClick={closeCart}
                className="px-6 py-2.5 rounded-full bg-espresso text-cream text-sm font-medium"
              >
                Explore Shop All
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 pb-4 border-b border-border"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[72px] h-[88px] rounded-xl object-cover border border-border shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeCart}
                    className="font-serif text-lg font-medium leading-tight block truncate hover:text-caramel-dark"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-taupe mt-0.5 mb-2.5">
                    {item.size} · {formatPrice(item.price)}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-border bg-card rounded-full">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        className="p-1.5 hover:text-caramel-dark"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-semibold w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        className="p-1.5 hover:text-caramel-dark"
                        aria-label="Increase"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      className="text-xs text-taupe underline hover:text-espresso"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 border-t border-border bg-card space-y-3">
          <div className="flex items-center justify-between text-base">
            <span className="text-taupe">Subtotal</span>
            <strong className="text-espresso">{formatPrice(subtotal)}</strong>
          </div>
          <p className="text-xs text-taupe">
            Shipping &amp; promo codes calculated at checkout.
          </p>
          <Link
            href="/checkout"
            onClick={closeCart}
            className="block w-full text-center py-3 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark transition-colors"
          >
            Proceed to Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}
