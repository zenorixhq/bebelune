"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Share2,
  Star,
  Truck,
  RotateCcw,
  Leaf,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { useProductStore } from "@/store/useProductStore";
import { useCartStore } from "@/store/useCartStore";
import { calculateDiscountPercent, formatPrice } from "@/lib/utils";
import { ProductCard } from "@/components/storefront/ProductCard";

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const router = useRouter();
  const products = useProductStore((s) => s.products);
  const categories = useProductStore((s) => s.categories);
  const fetchAll = useProductStore((s) => s.fetchAll);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wishlist = useCartStore((s) => s.wishlist);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);
  const [openAcc, setOpenAcc] = useState<string>("desc");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const product = products.find((p) => p.slug === params.slug);

  useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    }
    setActiveImage(0);
    setQuantity(1);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="container py-24 text-center space-y-4">
        <h1 className="font-serif text-3xl text-espresso">Piece not found</h1>
        <p className="text-sm text-taupe">
          This piece may have moved or sold out from our small batch.
        </p>
        <Link
          href="/products"
          className="inline-block px-6 py-2.5 rounded-full bg-espresso text-cream text-sm font-medium"
        >
          Back to Shop All
        </Link>
      </div>
    );
  }

  const catObj = categories.find((c) => c.slug === product.category);
  const images = product.images.length ? product.images : ["/logo.jpg"];
  const effectivePrice = product.salePrice ?? product.price;
  const discount = calculateDiscountPercent(product.price, product.salePrice);
  const isOOS = !product.inStock || product.stockCount <= 0;
  const isLowStock = !isOOS && product.stockCount <= 8;
  const isWished = wishlist.includes(product.id);

  const related = [
    ...products.filter((p) => p.id !== product.id && p.category === product.category),
    ...products.filter((p) => p.id !== product.id && p.category !== product.category),
  ].slice(0, 4);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAdd = () => {
    if (isOOS) return;
    addItem(product, quantity, selectedSize);
    openCart();
  };

  const handleBuyNow = () => {
    if (isOOS) return;
    addItem(product, quantity, selectedSize);
    router.push("/checkout");
  };

  return (
    <div className="container py-6 sm:py-10 space-y-14">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-taupe overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-espresso">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${product.category}`}
          className="hover:text-espresso"
        >
          {catObj ? catObj.name : product.category}
        </Link>
        <span>/</span>
        <span className="text-espresso font-medium truncate">{product.title}</span>
      </nav>

      {/* Main Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {images.length > 1 && (
            <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 shrink-0 bg-sand transition-all ${
                    activeImage === idx
                      ? "border-espresso opacity-100"
                      : "border-border opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div
            className="relative flex-1 aspect-[4/4.6] rounded-3xl overflow-hidden bg-sand border border-border select-none"
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null || images.length <= 1) return;
              const diff = touchStartX - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 40) {
                setActiveImage((prev) =>
                  diff > 0
                    ? (prev + 1) % images.length
                    : (prev - 1 + images.length) % images.length
                );
              }
              setTouchStartX(null);
            }}
          >
            <img
              src={images[activeImage]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {isOOS ? (
              <span className="absolute top-4 left-4 bg-[#6B5E53] text-cream text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                Out of Stock
              </span>
            ) : discount > 0 ? (
              <span className="absolute top-4 left-4 bg-espresso text-cream text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                Save {discount}%
              </span>
            ) : null}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImage((prev) => (prev - 1 + images.length) % images.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream/90 border border-border flex items-center justify-center shadow"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage((prev) => (prev + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream/90 border border-border flex items-center justify-center shadow"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-cream/90 border border-border text-xs font-semibold px-3 py-1 rounded-full">
                  {activeImage + 1} / {images.length}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Right: Details & Purchase Controls */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              {catObj ? catObj.name : product.category} · {product.ageLabel}
            </span>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs text-taupe border border-border bg-card px-3 py-1 rounded-full hover:border-espresso hover:text-espresso"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? "Copied!" : "Share"}</span>
            </button>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-espresso leading-tight">
            {product.title}
          </h1>

          <div className="flex items-center gap-2 text-sm">
            <div className="flex text-caramel-dark">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-caramel-dark" />
              ))}
            </div>
            <span className="text-taupe text-xs">
              {product.rating.toFixed(1)} · {product.reviewCount} parent reviews
            </span>
          </div>

          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="text-2xl font-semibold text-espresso">
              {formatPrice(effectivePrice)}
            </span>
            {product.salePrice && product.salePrice < product.price && (
              <span className="text-base text-taupe line-through">
                {formatPrice(product.price)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-[11px] font-semibold uppercase tracking-wider bg-espresso text-cream px-2.5 py-0.5 rounded-full">
                Save {discount}%
              </span>
            )}
          </div>

          <p
            className={`text-xs font-medium ${
              isOOS
                ? "text-[#8B3A3A]"
                : isLowStock
                ? "text-[#9A5B25]"
                : "text-[#4A6741]"
            }`}
          >
            {isOOS
              ? "Currently out of stock"
              : isLowStock
              ? `Only ${product.stockCount} left in this small batch`
              : `In stock (${product.stockCount} available) · Ready to dispatch`}
          </p>

          {/* Size Selector */}
          {product.sizes.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-espresso">
                Select Size:{" "}
                <span className="font-normal text-taupe">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                      selectedSize === sz
                        ? "bg-espresso text-cream border-espresso"
                        : "bg-card text-espresso border-border hover:border-espresso"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Wishlist */}
          <div className="flex items-center gap-3 pt-1">
            <div className="inline-flex items-center border border-border bg-card rounded-full h-12">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-11 h-full flex items-center justify-center"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-7 text-center text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(Math.max(1, product.stockCount), q + 1))
                }
                className="w-11 h-full flex items-center justify-center"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${
                isWished
                  ? "bg-sand border-caramel-dark text-[#9A4A3A]"
                  : "bg-card border-border text-espresso hover:border-espresso"
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWished ? "fill-[#9A4A3A]" : ""}`} />
            </button>
          </div>

          {/* CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              disabled={isOOS}
              onClick={handleAdd}
              className="py-3.5 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark transition-colors disabled:opacity-50"
            >
              {isOOS ? "Sold Out" : "Add to Bag"}
            </button>
            <button
              type="button"
              disabled={isOOS}
              onClick={handleBuyNow}
              className="py-3.5 rounded-full border border-espresso text-espresso text-sm font-medium hover:bg-espresso hover:text-cream transition-colors disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>

          {/* Trust Grid */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-sand border border-border text-xs">
            <div className="flex items-start gap-2.5">
              <Leaf className="w-4 h-4 text-caramel-dark shrink-0 mt-0.5" />
              <div>
                <strong className="block">Organic Cotton</strong>
                <span className="text-taupe">Gentle on baby skin</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-caramel-dark shrink-0 mt-0.5" />
              <div>
                <strong className="block">Fast Dispatch</strong>
                <span className="text-taupe">Ships in 24–48 hrs</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw className="w-4 h-4 text-caramel-dark shrink-0 mt-0.5" />
              <div>
                <strong className="block">Easy Exchanges</strong>
                <span className="text-taupe">7-day size swaps</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-caramel-dark shrink-0 mt-0.5" />
              <div>
                <strong className="block">Skin Safe</strong>
                <span className="text-taupe">AZO-free dyes</span>
              </div>
            </div>
          </div>

          {/* Accordions */}
          <div className="border-t border-border divide-y divide-border">
            {[
              {
                id: "desc",
                title: "Description & Fabric",
                body: `${product.description}\n\nFabric: ${product.fabric}`,
              },
              {
                id: "care",
                title: "Wash & Care Instructions",
                body: product.care,
              },
              {
                id: "ship",
                title: "Shipping & Returns",
                body: "Kerala delivery Rs. 50 · Pan-India Rs. 80 · Complimentary shipping above Rs. 1,999. Easy 7-day exchanges on unworn pieces.",
              },
            ].map((acc) => {
              const open = openAcc === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAcc(open ? "" : acc.id)}
                    className="w-full flex items-center justify-between py-4 text-sm font-semibold text-espresso"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-4 text-sm text-taupe whitespace-pre-line leading-relaxed">
                      {acc.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      <section className="pt-10 border-t border-border space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              You May Also Love
            </span>
            <h2 className="font-serif text-3xl font-medium text-espresso mt-0.5">
              Complete the Look
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-espresso underline hover:text-caramel-dark"
          >
            Shop All
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
