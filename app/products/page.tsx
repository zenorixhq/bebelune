"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useProductStore } from "@/store/useProductStore";
import { ProductCard } from "@/components/storefront/ProductCard";

const PRICE_OPTIONS = [
  { id: "all", label: "All Prices" },
  { id: "under1000", label: "Under Rs. 1,000" },
  { id: "1000to1500", label: "Rs. 1,000 – Rs. 1,500" },
  { id: "over1500", label: "Over Rs. 1,500" },
];

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const products = useProductStore((s) => s.products);
  const categories = useProductStore((s) => s.categories);
  const fetchAll = useProductStore((s) => s.fetchAll);

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceRange, setPriceRange] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [draftCategory, setDraftCategory] = useState(initialCategory);
  const [draftPriceRange, setDraftPriceRange] = useState("all");
  const [draftInStockOnly, setDraftInStockOnly] = useState(false);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
  }, [searchParams]);

  const filterList = (
    cat: string,
    q: string,
    price: string,
    stockOnly: boolean
  ) => {
    return products.filter((p) => {
      if (cat === "new-arrivals") {
        if (!p.isNewArrival && p.category !== "new-arrivals") return false;
      } else if (cat !== "all" && p.category !== cat) {
        return false;
      }
      if (q.trim()) {
        const lower = q.toLowerCase();
        const match =
          p.title.toLowerCase().includes(lower) ||
          p.ageLabel.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower);
        if (!match) return false;
      }
      const eff = p.salePrice ?? p.price;
      if (price === "under1000" && eff >= 1000) return false;
      if (price === "1000to1500" && (eff < 1000 || eff > 1500)) return false;
      if (price === "over1500" && eff <= 1500) return false;
      if (stockOnly && (!p.inStock || p.stockCount <= 0)) return false;
      return true;
    });
  };

  const filteredProducts = useMemo(() => {
    return filterList(selectedCategory, searchTerm, priceRange, inStockOnly).sort(
      (a, b) => {
        const pA = a.salePrice ?? a.price;
        const pB = b.salePrice ?? b.price;
        if (sortBy === "price-asc") return pA - pB;
        if (sortBy === "price-desc") return pB - pA;
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "newest")
          return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return (
          (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0) ||
          (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
        );
      }
    );
  }, [products, selectedCategory, searchTerm, priceRange, inStockOnly, sortBy]);

  const draftCount = useMemo(
    () => filterList(draftCategory, searchTerm, draftPriceRange, draftInStockOnly).length,
    [products, draftCategory, searchTerm, draftPriceRange, draftInStockOnly]
  );

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);
  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const openFilterSheet = () => {
    setDraftCategory(selectedCategory);
    setDraftPriceRange(priceRange);
    setDraftInStockOnly(inStockOnly);
    setIsFilterOpen(true);
  };

  const applyDraft = () => {
    setSelectedCategory(draftCategory);
    setPriceRange(draftPriceRange);
    setInStockOnly(draftInStockOnly);
    setIsFilterOpen(false);
  };

  const clearAll = () => {
    setSelectedCategory("all");
    setSearchTerm("");
    setPriceRange("all");
    setInStockOnly(false);
  };

  return (
    <div className="container py-6 sm:py-10 space-y-5">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-taupe">
        <Link href="/" className="hover:text-espresso">
          Home
        </Link>
        <span>/</span>
        <span className="text-espresso font-medium">
          {activeCategoryObj ? activeCategoryObj.name : "Shop All"}
        </span>
      </nav>

      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-caramel-dark">
          Small-Batch Essentials
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-espresso mt-0.5">
          {activeCategoryObj ? activeCategoryObj.name : "Shop All"}
        </h1>
        <p className="text-sm text-taupe mt-1 max-w-xl">
          {activeCategoryObj
            ? activeCategoryObj.description
            : "Explore every organic romper, knit, dress, swaddle, and pre-walker bootie crafted for little moments."}
        </p>
      </div>

      {/* Visual Category Bubble Strip (alnaya style) */}
      <div className="flex items-start gap-4 overflow-x-auto bg-sand border border-border rounded-3xl p-4 scrollbar-none">
        {[{ slug: "all", name: "All Pieces", image: "/logo.jpg" }, ...categories].map(
          (cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className="flex flex-col items-center shrink-0 w-[84px] gap-1.5 group"
              >
                <div
                  className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all bg-card ${
                    active
                      ? "border-espresso ring-2 ring-caramel ring-offset-2 ring-offset-sand"
                      : "border-border group-hover:border-espresso/60"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className={`text-[11px] leading-tight text-center ${
                    active ? "font-semibold text-espresso" : "text-taupe"
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          }
        )}
      </div>

      {/* Toolbar: Search, Filter Button, Sort By */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-card border border-border rounded-2xl p-3">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-cream border border-border rounded-full px-4 py-2">
          <Search className="w-4 h-4 text-taupe shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search rompers, booties, swaddles..."
            className="w-full bg-transparent text-sm outline-none text-espresso"
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={openFilterSheet}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-cream text-sm font-medium hover:border-espresso transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="bg-espresso text-cream text-[10px] font-semibold w-5 h-5 rounded-full inline-flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="px-4 py-2 rounded-full border border-border bg-cream text-sm font-medium text-espresso outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* Results count & Active Chips */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-taupe">
        <span>
          Showing <strong className="text-espresso">{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "piece" : "pieces"}
        </span>
        {(activeFilterCount > 0 || searchTerm.trim()) && (
          <div className="flex flex-wrap items-center gap-2">
            {selectedCategory !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sand border border-border text-espresso"
              >
                {activeCategoryObj?.name || selectedCategory} <X className="w-3 h-3" />
              </button>
            )}
            {priceRange !== "all" && (
              <button
                type="button"
                onClick={() => setPriceRange("all")}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sand border border-border text-espresso"
              >
                {PRICE_OPTIONS.find((p) => p.id === priceRange)?.label}{" "}
                <X className="w-3 h-3" />
              </button>
            )}
            {inStockOnly && (
              <button
                type="button"
                onClick={() => setInStockOnly(false)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sand border border-border text-espresso"
              >
                In Stock Only <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={clearAll}
              className="underline font-medium text-espresso"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-card border border-border rounded-3xl">
          <p className="font-serif text-2xl text-espresso mb-2">
            No matching pieces found
          </p>
          <p className="text-sm text-taupe mb-5">
            Try clearing a filter or exploring all collections.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="px-6 py-2.5 rounded-full bg-espresso text-cream text-sm font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Filter Drawer / Bottom Sheet */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-espresso-dark/45 backdrop-blur-[2px]"
            onClick={() => setIsFilterOpen(false)}
          />
          <aside className="relative w-full max-w-sm bg-cream h-full flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="font-serif text-2xl font-medium">Filter Pieces</h3>
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="p-1 text-taupe hover:text-espresso"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-taupe mb-3">
                  Category
                </h4>
                <div className="space-y-2">
                  {[{ slug: "all", name: "All Pieces" }, ...categories].map((c) => (
                    <button
                      key={c.slug}
                      type="button"
                      onClick={() => setDraftCategory(c.slug)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-colors ${
                        draftCategory === c.slug
                          ? "border-espresso bg-sand font-semibold text-espresso"
                          : "border-border bg-card text-espresso/85"
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-taupe mb-3">
                  Price Range
                </h4>
                <div className="space-y-2">
                  {PRICE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDraftPriceRange(opt.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-colors ${
                        draftPriceRange === opt.id
                          ? "border-espresso bg-sand font-semibold text-espresso"
                          : "border-border bg-card text-espresso/85"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-taupe mb-3">
                  Availability
                </h4>
                <label className="flex items-center justify-between px-4 py-3 rounded-xl border border-border bg-card text-sm cursor-pointer">
                  <span>In Stock Only</span>
                  <input
                    type="checkbox"
                    checked={draftInStockOnly}
                    onChange={(e) => setDraftInStockOnly(e.target.checked)}
                    className="accent-espresso w-4 h-4"
                  />
                </label>
              </div>
            </div>

            <div className="p-4 border-t border-border bg-card grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setDraftCategory("all");
                  setDraftPriceRange("all");
                  setDraftInStockOnly(false);
                }}
                className="py-2.5 rounded-full border border-espresso text-espresso text-sm font-medium"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={applyDraft}
                className="py-2.5 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark"
              >
                Show {draftCount} {draftCount === 1 ? "Piece" : "Pieces"}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container py-20 text-center text-taupe">
          Loading collection...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
