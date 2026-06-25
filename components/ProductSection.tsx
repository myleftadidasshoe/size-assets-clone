"use client";

import Link from "next/link";
import { ProductCard } from "./ProductCard";
import { getProduct } from "@/lib/products";

type Props = {
  title: string;
  slugs: string[];
  viewAllHref: string;
  viewAllLabel: string;
  variant?: "default" | "top-picks";
};

export function ProductSection({ title, slugs, viewAllHref, viewAllLabel, variant = "default" }: Props) {
  const resolved = slugs.map(getProduct).filter(Boolean);
  if (resolved.length === 0) return null;

  const [first, ...rest] = resolved;

  return (
    <section className="w-full px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>

        {variant === "top-picks" && first ? (
          <div className="mt-8 grid grid-cols-2 grid-flow-dense gap-4 md:grid-cols-4">
            <div className="col-span-2 row-span-2">
              <ProductCard product={first} />
            </div>
            {rest.map((product) => (
              <ProductCard key={product!.slug} product={product!} />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {resolved.map((product) => (
              <ProductCard key={product!.slug} product={product!} />
            ))}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <Link
            href={viewAllHref}
            className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-medium transition-colors hover:bg-black/5"
          >
            {viewAllLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
