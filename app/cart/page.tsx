"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-32 text-center">
        <ShoppingBag className="h-12 w-12 opacity-30" />
        <h1 className="mt-6 text-3xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-black/60">Discover our digital assets and add something big.</p>
        <Link
          href="/"
          className="mt-8 flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white transition-colors hover:bg-black/80"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] px-4 py-16 md:px-6 md:py-24">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Shopping cart</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ul className="flex flex-col gap-6">
            {items.map((item, idx) => (
              <li key={idx} className="flex gap-5 border-b border-black/5 pb-6">
                <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl bg-black/5">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                    unoptimized
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="text-lg font-semibold hover:opacity-70"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-black/60">{item.licenseLabel}</p>
                    </div>
                    <button
                      onClick={() => removeItem(idx)}
                      className="text-black/40 hover:text-black"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white px-3 py-1.5">
                      <button
                        onClick={() => updateQuantity(idx, item.quantity - 1)}
                        className="p-1"
                        aria-label="Decrease"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-[1.5rem] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(idx, item.quantity + 1)}
                        className="p-1"
                        aria-label="Increase"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-lg font-medium">€{item.unitPrice * item.quantity}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-fit rounded-3xl border border-black/10 bg-white p-6 md:p-8">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between text-black/70">
              <span>Subtotal</span>
              <span>€{subtotal}</span>
            </div>
            <div className="flex justify-between text-black/70">
              <span>Taxes</span>
              <span>Included</span>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-6 text-xl font-semibold">
            <span>Total</span>
            <span>€{subtotal}</span>
          </div>
          <Link
            href="/checkout"
            className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-black text-base font-medium text-white transition-colors hover:bg-black/80"
          >
            Checkout
            <ArrowRight className="h-5 w-5" />
          </Link>
          <p className="mt-4 text-center text-xs text-black/50">
            Google Pay, Link, PayPal, Venmo, Cash App and card payments available through Stripe.
          </p>
        </div>
      </div>
    </div>
  );
}
