"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Truck, RotateCcw, Star } from "lucide-react";
import { HeroSlider } from "@/components/storefront/HeroSlider";
import { ProductCard } from "@/components/storefront/ProductCard";
import { useProductStore } from "@/store/useProductStore";
import { reviews } from "@/data/mockData";

const AGE_STAGES = [
  {
    label: "0 – 3 Months",
    title: "Newborn",
    href: "/products?category=newborn",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80",
  },
  {
    label: "3 – 12 Months",
    title: "Infant",
    href: "/products?category=rompers",
    image:
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=600&q=80",
  },
  {
    label: "1 – 2 Years",
    title: "Baby",
    href: "/products?category=baby-boy",
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80",
  },
  {
    label: "2 – 5 Years",
    title: "Toddler",
    href: "/products?category=dresses-outfits",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80",
  },
];

export default function HomePage() {
  const products = useProductStore((s) => s.products);
  const categories = useProductStore((s) => s.categories);
  const fetchAll = useProductStore((s) => s.fetchAll);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const bestsellers = products.slice(0, 6);

  return (
    <div className="bg-cream overflow-x-hidden">
      {/* 1. Full-Width Hero Banner Slider (3/4 viewport) */}
      <HeroSlider />

      {/* 2. Shop by Category (Lilbucker-style editorial category cards) */}
      <section className="bg-cream border-b border-border py-10 sm:py-12">
        <div className="container">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
                Explore Collections
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-0.5">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs sm:text-sm font-medium text-espresso hover:text-caramel-dark inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className="group relative aspect-[4/4.6] rounded-2xl overflow-hidden bg-sand border border-border flex items-end p-4 sm:p-5"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-dark/75 via-espresso-dark/20 to-transparent" />
                <div className="relative z-10 w-full flex items-end justify-between gap-2 text-cream">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-medium leading-tight">
                      {cat.name}
                    </h3>
                    <span className="text-[11px] text-cream/80">{cat.subtitle}</span>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-cream/90 text-espresso flex items-center justify-center shrink-0 group-hover:bg-caramel transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Bestsellers & New Arrivals Grid (2x3 desktop, 2-col mobile + Shop All) */}
      <section className="py-12 sm:py-16 bg-cream">
        <div className="container">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
                Loved by Parents
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-0.5">
                Bestsellers &amp; New Drops
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-espresso hover:text-caramel-dark"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark transition-colors"
            >
              <span>Shop All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Editorial Brand Split (Lilbucker-style story block) */}
      <section className="py-12 sm:py-16 bg-sand border-y border-border">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3.6] rounded-3xl overflow-hidden border border-border bg-card">
              <img
                src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=1000&q=80"
                alt="bebelune organic babywear"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              Made for Little Moments
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight">
              Gentle on newborn skin. Built to be passed down.
            </h2>
            <p className="text-sm sm:text-base text-taupe leading-relaxed max-w-lg">
              Every romper, knit bonnet, and pre-walker bootie is sewn in small batches from
              GOTS-certified organic cotton and breathable linen—designed in warm cream,
              caramel, and espresso tones.
            </p>
            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark transition-colors"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Community / @bebelune Mosaic (Lilbucker-style 4-tile strip) */}
      <section className="py-12 sm:py-14 bg-cream">
        <div className="container">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
                @bebelune
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-0.5">
                Little Moments in the Wild
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80",
              "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80",
              "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80",
              "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=700&q=80",
            ].map((src, i) => (
              <Link
                key={i}
                href="/products"
                className="group aspect-square rounded-2xl overflow-hidden bg-sand border border-border"
              >
                <img
                  src={src}
                  alt={`bebelune moment ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Shop by Age / Milestone (Chicco-style 4-card growth strip) */}
      <section className="py-12 sm:py-16 bg-sand border-y border-border">
        <div className="container">
          <div className="text-center mb-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              Growing Together
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-0.5">
              Shop by Age
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {AGE_STAGES.map((stage) => (
              <Link
                key={stage.title}
                href={stage.href}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[4/4.2] overflow-hidden bg-cream">
                  <img
                    src={stage.image}
                    alt={stage.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 text-center">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-espresso">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-taupe">{stage.label}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Parents Trust bebelune */}
      <section className="py-12 bg-cream border-b border-border">
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-1.5">
            <Leaf className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">100% Organic</h3>
            <p className="text-xs text-taupe">GOTS-certified soft cotton</p>
          </div>
          <div className="space-y-1.5">
            <ShieldCheck className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">Skin Safe</h3>
            <p className="text-xs text-taupe">AZO-free &amp; gentle dyes</p>
          </div>
          <div className="space-y-1.5">
            <Truck className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">Free Shipping</h3>
            <p className="text-xs text-taupe">On orders above Rs. 1,999</p>
          </div>
          <div className="space-y-1.5">
            <RotateCcw className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">Easy Exchanges</h3>
            <p className="text-xs text-taupe">7-day hassle-free returns</p>
          </div>
        </div>
      </section>

      {/* 7. Parent Reviews */}
      <section className="py-14 bg-sand">
        <div className="container">
          <div className="text-center mb-9">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              Happy Families
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-0.5">
              Trusted by Parents
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-card border border-border rounded-2xl p-6 space-y-3"
              >
                <div className="flex gap-0.5 text-caramel-dark">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-caramel-dark" />
                  ))}
                </div>
                <p className="text-sm text-espresso/90 leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div className="pt-2 border-t border-border text-xs">
                  <strong className="text-espresso">{rev.author}</strong> ·{" "}
                  <span className="text-taupe">{rev.location}</span>
                  <div className="text-caramel-dark mt-0.5">{rev.piece}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="py-16 bg-cream">
        <div className="container max-w-xl text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
            Join the Circle
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-1 mb-2">
            5% off your first little moment
          </h2>
          <p className="text-sm text-taupe mb-6">
            Early access to seasonal drops, restock alerts, and gentle parenting notes.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
              setEmail("");
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3 rounded-full border border-border bg-card text-sm outline-none focus:border-espresso"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-espresso text-cream text-sm font-medium hover:bg-espresso-dark transition-colors"
            >
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="text-xs font-medium text-espresso mt-3">
              Welcome to bebelune! Use code <strong>BEBELUNE5</strong> at checkout.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
