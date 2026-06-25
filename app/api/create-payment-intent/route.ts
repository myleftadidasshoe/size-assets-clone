import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  return new Stripe(key, { typescript: true });
}

export async function POST(req: NextRequest) {
  try {
    const { items } = await req.json();

    const amount = items.reduce(
      (sum: number, item: { unitPrice: number; quantity: number }) =>
        sum + item.unitPrice * item.quantity,
      0
    );

    const paymentIntent = await getStripe().paymentIntents.create({
      amount: amount * 100,
      currency: "eur",
      automatic_payment_methods: { enabled: true },
      metadata: {
        items: JSON.stringify(
          items.map((item: { product: { name: string; slug: string }; licenseLabel: string; quantity: number }) => ({
            name: item.product.name,
            slug: item.product.slug,
            license: item.licenseLabel,
            quantity: item.quantity,
          }))
        ),
      },
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create payment intent";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
