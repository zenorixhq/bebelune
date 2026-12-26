"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "@/types/store";

interface CartState {
  items: CartItem[];
  wishlist: string[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number, size?: string) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      wishlist: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      addItem: (product, quantity = 1, size) => {
        const chosenSize = size || product.sizes?.[0] || "Standard";
        const key = `${product.id}__${chosenSize}`;
        const price = product.salePrice ?? product.price;
        const current = get().items;
        const existing = current.find((i) => i.key === key);

        if (existing) {
          set({
            items: current.map((i) =>
              i.key === key ? { ...i, quantity: i.quantity + quantity } : i
            ),
          });
        } else {
          set({
            items: [
              ...current,
              {
                key,
                productId: product.id,
                slug: product.slug,
                title: product.title,
                ageLabel: product.ageLabel,
                size: chosenSize,
                price,
                image: product.images[0] || "/logo.jpg",
                quantity,
              },
            ],
          });
        }
      },
      updateQuantity: (key, delta) => {
        const next = get()
          .items.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + delta } : i
          )
          .filter((i) => i.quantity > 0);
        set({ items: next });
      },
      removeItem: (key) => {
        set({ items: get().items.filter((i) => i.key !== key) });
      },
      clearCart: () => set({ items: [] }),
      toggleWishlist: (productId) => {
        const list = get().wishlist;
        set({
          wishlist: list.includes(productId)
            ? list.filter((id) => id !== productId)
            : [...list, productId],
        });
      },
    }),
    {
      name: "bebelune_cart_store_v2",
      partialize: (state) => ({ items: state.items, wishlist: state.wishlist }),
    }
  )
);
