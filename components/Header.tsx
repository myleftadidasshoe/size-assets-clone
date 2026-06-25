"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Search, ShoppingBag, User, X, Menu, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

const navLinks = [
  { href: "/category/motion", label: "Motion" },
  { href: "/category/mockups", label: "Mockups" },
  { href: "/category/music", label: "Music" },
  { href: "/category/bundles", label: "Bundles" },
  { href: "/features", label: "Features" },
];

export function Header() {
  const pathname = usePathname();
  const { totalItems, items, subtotal, updateQuantity, removeItem } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[#f5f5f5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight">SIZE ASSETS</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-opacity hover:opacity-60 ${
                  pathname === link.href ? "opacity-100" : "opacity-80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-full border border-black/10 bg-white/50 px-3 py-1.5 md:flex">
              <Search className="h-4 w-4 opacity-50" />
              <input
                type="text"
                placeholder="Type to search..."
                className="w-32 bg-transparent text-sm outline-none placeholder:text-black/40 lg:w-44"
              />
            </div>

            <button
              onClick={() => setDrawerOpen(true)}
              className="relative flex items-center gap-1.5 text-sm font-medium"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="hidden sm:inline">Cart</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black text-[10px] text-white">
                {totalItems}
              </span>
            </button>

            <Link
              href="/account"
              className="hidden items-center gap-1.5 text-sm font-medium md:flex"
            >
              <User className="h-5 w-5" />
              Account
            </Link>

            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-black/5 px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#f5f5f5] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Your Cart</h2>
              <button onClick={() => setDrawerOpen(false)} aria-label="Close cart">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <p className="text-sm opacity-60">Your cart is empty.</p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {items.map((item, idx) => (
                    <li key={idx} className="flex gap-4 border-b border-black/5 pb-4">
                      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-black/5">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                          unoptimized
                        />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium">{item.product.name}</p>
                            <p className="text-xs opacity-60">{item.licenseLabel}</p>
                          </div>
                          <button
                            onClick={() => removeItem(idx)}
                            className="text-black/40 hover:text-black"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-2 py-1">
                            <button
                              onClick={() => updateQuantity(idx, item.quantity - 1)}
                              className="p-1"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[1rem] text-center text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(idx, item.quantity + 1)}
                              className="p-1"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-sm font-medium">
                            €{item.unitPrice * item.quantity}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="mt-6 border-t border-black/10 pt-6">
                <div className="flex items-center justify-between text-lg font-semibold">
                  <span>Subtotal</span>
                  <span>€{subtotal}</span>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setDrawerOpen(false)}
                  className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-black text-sm font-medium text-white transition-colors hover:bg-black/80"
                >
                  Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
