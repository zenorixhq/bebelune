"use client";

import { create } from "zustand";
import { categories as defaultCategories, products as defaultProducts } from "@/data/mockData";
import { Category, Product } from "@/types/store";

interface ProductState {
  products: Product[];
  categories: Category[];
  hasLoaded: boolean;
  isLoading: boolean;
  fetchAll: () => Promise<void>;
  addProduct: (input: Omit<Product, "id">) => Promise<Product>;
  updateProduct: (id: string, patch: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  saveCategories: (next: Category[]) => Promise<void>;
}

const PROD_CACHE = "bebelune_products_v2";
const CAT_CACHE = "bebelune_categories_v2";

function readCache<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeCache<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: defaultProducts,
  categories: defaultCategories,
  hasLoaded: false,
  isLoading: false,

  fetchAll: async () => {
    if (get().isLoading) return;
    set({ isLoading: true });
    try {
      const [pRes, cRes] = await Promise.all([
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" }),
      ]);
      const pData = pRes.ok ? await pRes.json() : readCache(PROD_CACHE, defaultProducts);
      const cData = cRes.ok ? await cRes.json() : readCache(CAT_CACHE, defaultCategories);
      const cachedP = readCache<Product[] | null>(PROD_CACHE, null);
      const cachedC = readCache<Category[] | null>(CAT_CACHE, null);

      const finalP = Array.isArray(cachedP) && cachedP.length > 0 ? cachedP : pData;
      const finalC = Array.isArray(cachedC) && cachedC.length > 0 ? cachedC : cData;

      set({ products: finalP, categories: finalC, hasLoaded: true, isLoading: false });
    } catch {
      set({
        products: readCache(PROD_CACHE, defaultProducts),
        categories: readCache(CAT_CACHE, defaultCategories),
        hasLoaded: true,
        isLoading: false,
      });
    }
  },

  addProduct: async (input) => {
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const created: Product = res.ok
      ? await res.json()
      : { ...input, id: `prod-${Date.now()}` };
    const next = [created, ...get().products];
    writeCache(PROD_CACHE, next);
    set({ products: next });
    return created;
  },

  updateProduct: async (id, patch) => {
    await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    }).catch(() => {});
    const next = get().products.map((p) => (p.id === id ? { ...p, ...patch } : p));
    writeCache(PROD_CACHE, next);
    set({ products: next });
  },

  deleteProduct: async (id) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" }).catch(() => {});
    const next = get().products.filter((p) => p.id !== id);
    writeCache(PROD_CACHE, next);
    set({ products: next });
  },

  saveCategories: async (next) => {
    await fetch("/api/categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    }).catch(() => {});
    writeCache(CAT_CACHE, next);
    set({ categories: next });
  },
}));
