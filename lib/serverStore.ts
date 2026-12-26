import {
  categories as defaultCategories,
  products as defaultProducts,
  sampleOrders as defaultOrders,
} from "@/data/mockData";
import { Category, Order, Product } from "@/types/store";

// Lightweight server-side in-memory store for API routes (mirrors alnaya's API contract
// without requiring a live PostgreSQL instance to build or deploy).
const globalForStore = globalThis as unknown as {
  __bebeluneProducts?: Product[];
  __bebeluneCategories?: Category[];
  __bebeluneOrders?: Order[];
};

export function getServerProducts(): Product[] {
  if (!globalForStore.__bebeluneProducts) {
    globalForStore.__bebeluneProducts = defaultProducts.map((p) => ({ ...p }));
  }
  return globalForStore.__bebeluneProducts;
}

export function setServerProducts(next: Product[]) {
  globalForStore.__bebeluneProducts = next;
}

export function getServerCategories(): Category[] {
  if (!globalForStore.__bebeluneCategories) {
    globalForStore.__bebeluneCategories = defaultCategories.map((c) => ({ ...c }));
  }
  return globalForStore.__bebeluneCategories;
}

export function setServerCategories(next: Category[]) {
  globalForStore.__bebeluneCategories = next;
}

export function getServerOrders(): Order[] {
  if (!globalForStore.__bebeluneOrders) {
    globalForStore.__bebeluneOrders = defaultOrders.map((o) => ({ ...o }));
  }
  return globalForStore.__bebeluneOrders;
}

export function setServerOrders(next: Order[]) {
  globalForStore.__bebeluneOrders = next;
}
