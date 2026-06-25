"use client";

import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  ExpressCheckoutElement,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

function CheckoutForm({ clientSecret }: { clientSecret: string }) {
  const stripe = useStripe();
  const elements = useElements();
  const { subtotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError.message || "Payment validation failed");
      setLoading(false);
      return;
    }

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
    });

    if (confirmError) {
      setError(confirmError.message || "Payment failed");
    } else {
      clearCart();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl border border-black/10 bg-white p-4">
        <ExpressCheckoutElement
          options={{
            layout: { maxColumns: 1, maxRows: 1 },
            buttonHeight: 48,
            paymentMethodOrder: [
              "googlePay",
              "applePay",
              "link",
              "paypal",
            ],
          }}
          onConfirm={async ({ paymentFailed }) => {
            if (!stripe || !elements) return;

            const { error: submitError } = await elements.submit();
            if (submitError) {
              paymentFailed({ reason: "invalid_payment_data", message: submitError.message });
              return;
            }

            const { error: confirmError } = await stripe.confirmPayment({
              elements,
              clientSecret,
              confirmParams: {
                return_url: `${window.location.origin}/checkout/success`,
              },
            });

            if (confirmError) {
              paymentFailed({ reason: "fail", message: confirmError.message });
            } else {
              clearCart();
            }
          }}
        />
      </div>

      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-black/10" />
        </div>
        <span className="relative bg-[#f5f5f5] px-3 text-xs uppercase tracking-wide text-black/50">
          Or pay another way
        </span>
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-4">
        <PaymentElement
          options={{
            layout: "tabs",
            defaultValues: { billingDetails: { email: "" } },
            paymentMethodOrder: ["card", "link", "paypal", "venmo", "cashapp"],
          }}
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="h-14 w-full rounded-full bg-black text-base font-medium text-white transition-colors hover:bg-black/80 disabled:opacity-60"
      >
        {loading ? "Processing…" : `Pay €${Number(subtotal).toFixed(2)}`}
      </button>

      <p className="text-center text-xs text-black/50">
        Google Pay, Apple Pay, Link, PayPal, Venmo and Cash App are shown when
        supported by the customer&apos;s device and region. Prices are in EUR.
      </p>
    </form>
  );
}

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    if (items.length === 0) return;
    fetch("/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) setClientSecret(data.clientSecret);
        else setFetchError(data.error || "Failed to initialize checkout");
      })
      .catch((err) => setFetchError(err.message));
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center md:py-32">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-black/60">Add something before checking out.</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-16 md:py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
      <p className="mt-2 text-black/60">Fast, secure payment with Stripe.</p>

      <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6">
        <div className="flex items-center justify-between text-lg font-semibold">
          <span>Total</span>
          <span>€{Number(subtotal).toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-8">
        {fetchError ? (
          <p className="text-red-600">{fetchError}</p>
        ) : clientSecret ? (
          <Elements
            stripe={stripePromise}
            options={{
              clientSecret,
              appearance: {
                theme: "stripe",
                variables: {
                  colorPrimary: "#111",
                  colorBackground: "#ffffff",
                  colorText: "#111",
                  borderRadius: "12px",
                },
              },
              loader: "auto",
            }}
          >
            <CheckoutForm clientSecret={clientSecret} />
          </Elements>
        ) : (
          <div className="flex h-32 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-black/20 border-t-black" />
          </div>
        )}
      </div>
    </div>
  );
}
