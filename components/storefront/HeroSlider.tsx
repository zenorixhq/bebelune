"use client";

import { useRef, useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    eyebrow: "Autumn / Winter Capsule",
    title: "Softness woven for their earliest days.",
    subtitle:
      "Thoughtfully crafted baby & toddler essentials in breathable organic cotton—made for little moments.",
    ctaLabel: "Shop Now",
    ctaHref: "/products",
    image:
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "Curated Essentials",
    title: "Heirloom knits & gentle silhouettes.",
    subtitle:
      "Explore our small-batch collections in warm cream, caramel, and espresso tones.",
    ctaLabel: "Shop by Collection",
    ctaHref: "/#shop-by-category",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1600&q=80",
  },
];

export function HeroSlider() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    if (!trackRef.current) return;
    const idx = Math.round(trackRef.current.scrollLeft / trackRef.current.clientWidth);
    setActive(idx);
  };

  const goTo = (idx: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollTo({
      left: idx * trackRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full h-[50svh] sm:h-[75svh] min-h-[360px] sm:min-h-[460px] overflow-hidden">
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-none scroll-smooth"
      >
        {SLIDES.map((s, idx) => (
          <div
            key={idx}
            className="relative shrink-0 w-full h-full snap-start flex items-end pb-16 sm:pb-20 bg-cover bg-center"
            style={{ backgroundImage: `url('${s.image}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-dark/75 via-espresso-dark/30 to-espresso-dark/10" />
            <div className="container relative z-10 text-cream max-w-2xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-caramel mb-2">
                {s.eyebrow}
              </span>
              {idx === 0 ? (
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] mb-4">
                  {s.title}
                </h1>
              ) : (
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] mb-4">
                  {s.title}
                </h2>
              )}
              <p className="text-sm sm:text-base text-cream/90 max-w-lg mb-6">
                {s.subtitle}
              </p>
              <Link
                href={s.ctaHref}
                className="inline-flex items-center px-7 py-3 rounded-full bg-cream text-espresso text-sm font-medium hover:bg-caramel hover:text-espresso-dark transition-colors"
              >
                {s.ctaLabel}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Dot Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full border border-cream/80 transition-all ${
              active === idx ? "w-7 bg-cream" : "w-2.5 bg-cream/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
