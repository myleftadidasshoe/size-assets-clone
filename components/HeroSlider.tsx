"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlugs, getProduct } from "@/lib/products";

const heroProducts = heroSlugs.map(getProduct).filter(Boolean);

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === active) {
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [active]);

  useEffect(() => {
    timer.current = setInterval(() => {
      setActive((prev) => (prev + 1) % heroProducts.length);
    }, 7000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const goTo = (idx: number) => {
    setActive(idx);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setActive((prev) => (prev + 1) % heroProducts.length);
    }, 7000);
  };

  return (
    <section className="relative w-full px-4 pb-8 pt-24 md:px-6 md:pb-16 md:pt-32">
      <div className="mx-auto max-w-6xl text-center">
        <h1 className="mx-auto max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight text-[#111] md:text-7xl lg:text-8xl">
          Create something big
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-black/60 md:text-lg">
          Timeless digital assets designed and produced by Studio Size exclusively.
        </p>
      </div>

      <div className="mx-auto mt-14 max-w-[1400px]">
        <div className="relative overflow-hidden rounded-3xl bg-black/5">
          <div className="relative aspect-[16/10] w-full md:aspect-[16/8]">
            {heroProducts.map((product, idx) =>
              product ? (
                <div
                  key={product.slug}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    idx === active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <Link href={`/product/${product.slug}`} className="relative block h-full w-full">
                    {product.video ? (
                      <video
                        ref={(el) => { videoRefs.current[idx] = el; }}
                        src={product.video}
                        poster={product.image}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : null}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-8 left-6 text-white md:bottom-12 md:left-10">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide backdrop-blur-md">
                        {product.category}
                      </span>
                      <h2 className="mt-3 text-3xl font-semibold md:text-5xl">{product.name}</h2>
                      <p className="mt-2 text-lg md:text-xl">€{product.price}</p>
                    </div>
                  </Link>
                </div>
              ) : null
            )}
          </div>

          <button
            onClick={() => goTo((active - 1 + heroProducts.length) % heroProducts.length)}
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg backdrop-blur-md transition-transform hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => goTo((active + 1) % heroProducts.length)}
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg backdrop-blur-md transition-transform hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {heroProducts.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                className={`h-2 w-2 rounded-full transition-all ${
                  idx === active ? "w-6 bg-white" : "bg-white/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
