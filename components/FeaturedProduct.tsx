"use client";

import Link from "next/link";
import Image from "next/image";
import { getProduct } from "@/lib/products";

export function FeaturedProduct() {
  const product = getProduct("machine");
  if (!product) return null;

  return (
    <section className="w-full px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-black text-white md:grid-cols-2">
          <div className="p-8 md:p-14">
            <span className="text-xs font-semibold uppercase tracking-wide opacity-60">
              {product.category}
            </span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
              {product.name}
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed opacity-80">
              {product.shortDescription}
            </p>
            <div className="mt-6 space-y-2 text-sm opacity-80">
              <p>
                <strong className="text-white">Formats Included:</strong> {product.formats}
              </p>
              <p>
                <strong className="text-white">Software:</strong> {product.software}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <span className="text-2xl font-semibold">€{product.price}</span>
              <Link
                href={`/product/${product.slug}`}
                className="flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-white/90"
              >
                View item
              </Link>
            </div>
          </div>
          <div className="relative aspect-square w-full md:aspect-auto md:h-full">
            {product.video ? (
              <video
                src={product.video}
                poster={product.image}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                unoptimized
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
