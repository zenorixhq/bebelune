"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Truck, Sparkles, Star } from "lucide-react";
import { HeroSlider } from "@/components/storefront/HeroSlider";
import { ProductCard } from "@/components/storefront/ProductCard";
import { useProductStore } from "@/store/useProductStore";
import { reviews } from "@/data/mockData";

export default function HomePage() {
  const products = useProductStore((s) => s.products);
  const categories = useProductStore((s) => s.categories);
  const fetchAll = useProductStore((s) => s.fetchAll);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const featuredProducts = products.slice(0, 6);

  return (
    <div className="bg-cream overflow-x-hidden">
      {/* 1. Single Scrollable 2-Image Hero */}
      <HeroSlider />

      {/* 2. Shop by Category (2x2 on mobile, 3x2 on desktop, inspired by alnaya) */}
      <section id="shop-by-category" className="py-14 sm:py-16 bg-cream border-b border-border/70">
        <div className="container">
          <div className="bg-card/90 border border-border rounded-3xl p-4 sm:p-7 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border/70 pb-4 mb-5">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Curated by Stage</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-0.5">
                  Shop by Category
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs sm:text-sm font-semibold text-espresso hover:text-caramel-dark inline-flex items-center gap-1 group"
              >
                <span>View All Categories</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {categories.slice(0, 6).map((cat, idx) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="group bg-cream/60 border border-border rounded-2xl p-2.5 sm:p-3 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3.6] rounded-t-[1.2rem] rounded-b-lg overflow-hidden bg-sand">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {idx === 0 && (
                      <span className="absolute top-2 right-2 bg-espresso text-cream text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        New Drop
                      </span>
                    )}
                  </div>
                  <div className="pt-2.5 pb-0.5 text-center">
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-espresso group-hover:text-caramel-dark transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-taupe mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Collection (2x3 row + Shop All button) */}
      <section className="py-14 sm:py-16 bg-sand">
        <div className="container">
          <div className="text-center max-w-xl mx-auto mb-9">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              Small-Batch Essentials
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-1">
              The Collection
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-espresso text-espresso text-sm font-medium hover:bg-espresso hover:text-cream transition-colors"
            >
              <span>Shop All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Value Badges */}
      <section className="py-12 bg-cream border-y border-border">
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-1.5">
            <Leaf className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">100% Organic</h3>
            <p className="text-xs text-taupe">GOTS-certified soft cotton</p>
          </div>
          <div className="space-y-1.5">
            <Sparkles className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">Small-Batch</h3>
            <p className="text-xs text-taupe">Thoughtfully sewn in India</p>
          </div>
          <div className="space-y-1.5">
            <Truck className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">Free Shipping</h3>
            <p className="text-xs text-taupe">On orders above Rs. 1,999</p>
          </div>
          <div className="space-y-1.5">
            <ShieldCheck className="w-6 h-6 mx-auto text-caramel-dark" />
            <h3 className="font-serif text-lg font-semibold">Skin Safe</h3>
            <p className="text-xs text-taupe">AZO-free &amp; gentle dyes</p>
          </div>
        </div>
      </section>

      {/* 5. Our Story */}
      <section id="our-story" className="py-16 bg-cream">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
              <img
                src="/logo.jpg"
                alt="bebelune — Made for little moments"
                className="w-full rounded-2xl"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso">
              Made for little moments.
            </h2>
            <p className="text-taupe leading-relaxed">
              At <strong className="text-espresso">bebelune</strong>, we believe the earliest years
              deserve clothing that feels as gentle as a hug. Every romper, knit bonnet, and
              pre-walker bootie is sewn in small batches from breathable organic cotton and linen
              blends.
            </p>
            <p className="text-taupe leading-relaxed">
              Designed in warm, earth-inspired tones of cream, caramel, and espresso, our pieces
              mix and match effortlessly—passing down beautifully from one sibling to the next.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Parent Reviews */}
      <section className="py-14 bg-sand border-t border-border">
        <div className="container">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-caramel-dark">
              In Their Words
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-1">
              Loved by Parents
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

      {/* 7. Newsletter */}
      <section className="py-16 bg-cream">
        <div className="container max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-caramel-dark">
            Join the Circle
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso mt-1 mb-2">
            5% off your first little moment
          </h2>
          <p className="text-sm text-taupe mb-6">
            Receive early access to seasonal drops, restock alerts, and gentle parenting notes.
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
