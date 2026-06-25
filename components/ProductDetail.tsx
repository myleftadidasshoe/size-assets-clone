"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";
import { getProduct } from "@/lib/products";

export function ProductDetail({ product }: { product: Product }) {
  const [selectedLicense, setSelectedLicense] = useState(product.licenseOptions[0]);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const related = (product.relatedSlugs || [])
    .map(getProduct)
    .filter((p): p is Product => Boolean(p));

  const handleAdd = () => {
    addItem(product, selectedLicense.label, selectedLicense.price, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="w-full">
      <div className="mx-auto max-w-[1600px] px-4 py-10 md:px-6 md:py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="group relative aspect-square overflow-hidden rounded-3xl bg-black/5">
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
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  unoptimized
                />
              )}
            </div>
            {product.gallery.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {product.gallery.map((src, idx) => (
                  <div
                    key={idx}
                    className="group relative aspect-square overflow-hidden rounded-xl bg-black/5"
                  >
                    <Image
                      src={src}
                      alt={`${product.name} preview ${idx + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 33vw, 16vw"
                      unoptimized
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <Link
              href={`/category/${product.category.toLowerCase()}`}
              className="w-fit rounded-full bg-black/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide"
            >
              {product.category}
            </Link>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              {product.name}
            </h1>

            <div className="mt-6 flex items-center gap-3">
              {product.licenseOptions.map((license) => (
                <button
                  key={license.label}
                  onClick={() => setSelectedLicense(license)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    selectedLicense.label === license.label
                      ? "bg-black text-white"
                      : "bg-white text-black hover:bg-black/5"
                  }`}
                >
                  {license.label}
                </button>
              ))}
              <Link
                href="/licences"
                className="ml-auto text-sm underline underline-offset-4 opacity-60 hover:opacity-100"
              >
                View licenses
              </Link>
            </div>

            <p className="mt-8 text-lg leading-relaxed text-black/70">
              {product.shortDescription}
            </p>

            <div className="mt-6 space-y-3 text-sm text-black/70">
              <p>
                <strong className="text-black">Formats Included:</strong> {product.formats}
              </p>
              <p>
                <strong className="text-black">Software:</strong> {product.software}
              </p>
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-black/10 pt-8">
              <span className="text-4xl font-semibold">€{selectedLicense.price}</span>
              <button
                onClick={handleAdd}
                className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-black text-base font-medium text-white transition-colors hover:bg-black/80"
              >
                {added ? (
                  <>
                    <Check className="h-5 w-5" /> Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-5 w-5" /> Add to cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="border-t border-black/5 bg-white/40 px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-[1600px]">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              More {product.category} assets
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {related.slice(0, 4).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
