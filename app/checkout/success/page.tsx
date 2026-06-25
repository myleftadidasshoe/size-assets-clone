"use client";

import Link from "next/link";
import { Check } from "lucide-react";

export default function CheckoutSuccessPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center md:py-32">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-white">
        <Check className="h-8 w-8" />
      </div>
      <h1 className="mt-6 text-3xl font-semibold">Thank you</h1>
      <p className="mt-2 text-black/60">
        Your payment succeeded. You will receive a download link by email shortly.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white"
      >
        Back to shop
      </Link>
    </div>
  );
}
