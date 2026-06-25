"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-black/5"
    >
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        sizes="(max-width: 768px) 50vw, 25vw"
        unoptimized
      />
      {product.video && (
        <video
          src={product.video}
          poster={product.image}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          onMouseEnter={(e) => e.currentTarget.play()}
          onMouseLeave={(e) => {
            e.currentTarget.pause();
            e.currentTarget.currentTime = 0;
          }}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute left-4 top-4">
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-black backdrop-blur-sm">
          {product.category}
        </span>
      </div>
      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="text-lg font-semibold leading-tight">{product.name}</h3>
        <p className="mt-0.5 text-sm opacity-90">€{product.price}</p>
      </div>
    </Link>
  );
}
