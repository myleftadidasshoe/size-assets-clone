# Size Assets Clone

High-fidelity clone of [size-assets.com](https://size-assets.com) with a Stripe-powered shop and scraped motion graphics.

## What's included

- Next.js 16 + TypeScript + Tailwind CSS
- Homepage hero slider, product grids, featured product, bundles, music section
- Dynamic product detail pages with licence selector
- Cart drawer + cart page with quantity controls
- Custom Stripe checkout (`/checkout`) using `PaymentIntent` + Stripe Elements
  - `ExpressCheckoutElement` for Google Pay, Apple Pay, Link and PayPal
  - `PaymentElement` for cards and additional wallets (Venmo, Cash App, PayPal)
- Stripe webhook handler (`/api/webhooks/stripe`) for `payment_intent.succeeded` / `payment_intent.payment_failed`
- Stripe MCP configuration for Cursor and VS Code
- Downloaded motion graphics in `public/videos/` used for hero, cards and product pages

## Setup

```bash
cd size-assets-clone
npm install
```

Copy `example.env` to `.env.local` and add your keys from the [Stripe Dashboard](https://dashboard.stripe.com/apikeys):

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Run dev:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stripe express checkout

The checkout is built around Stripe’s `ExpressCheckoutElement` so customers can pay with a single tap using:

- Google Pay
- Apple Pay
- Link
- PayPal

The `PaymentElement` also offers card payments and will display Venmo / Cash App when the customer’s device and Stripe account support them. The shop currently prices assets in **EUR**; wallets that require a US/USD setup (e.g. Venmo, Cash App) will only appear for eligible customers.

## Stripe MCP

Project-level MCP configs are included so your AI agent can manage Stripe resources directly:

- `.cursor/mcp.json` — Cursor project-level config
- `.vscode/mcp.json` — VS Code workspace config

To activate:

1. Create a **restricted key** in the Stripe Dashboard with the scopes you need (e.g. read/write PaymentIntents, Products, Prices, Refunds).
2. Replace `rk_...` in the relevant config file with your real restricted key.
3. Restart your editor/AI agent and ask it to list Stripe tools.

You can also run Stripe’s local MCP server:

```bash
npm run stripe:mcp
```

This uses `npx @stripe/mcp` with the `STRIPE_SECRET_KEY` from your environment.

## Stripe CLI & webhooks

Install the [Stripe CLI](https://docs.stripe.com/cli), then forward events to the local webhook endpoint:

```bash
npm run stripe:listen
```

This runs:

```bash
stripe listen --forward-to http://localhost:3000/api/webhooks/stripe
```

Copy the printed webhook signing secret into `.env.local` as `STRIPE_WEBHOOK_SECRET`.

To simulate a successful payment:

```bash
npm run stripe:trigger
```

## Re-scrape videos

```bash
python3 scripts/download_videos.py
```

This re-downloads the latest Vimeo previews from the live site into `public/videos/`.

## Production notes

- Switch from test keys (`pk_test_...` / `sk_test_...`) to live keys before accepting real payments.
- Enable the payment methods you want (Apple Pay, Google Pay, PayPal, Venmo, Cash App) in your Stripe Dashboard.
- Replace the webhook fulfillment `TODO` in `app/api/webhooks/stripe/route.ts` with your actual delivery logic (email download links, grant dashboard access, etc.).
- Configure a production webhook endpoint in the Stripe Dashboard and update `STRIPE_WEBHOOK_SECRET`.

## Deploy to Vercel with a Cloudflare domain

Your domain `size-asset.com` is on Cloudflare. The easiest setup is Vercel hosting + Cloudflare DNS.

### 1. Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. Add the production environment variables from `example.env.production`:
   ```env
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
   STRIPE_SECRET_KEY=sk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   NEXT_PUBLIC_BASE_URL=https://size-asset.com
   ```
4. Deploy.

### 2. Point Cloudflare domain to Vercel

1. In Vercel project settings, go to **Domains** and add `size-asset.com`.
2. Vercel will give you a target: `cname.vercel-dns.com`.
3. In Cloudflare DNS for `size-asset.com`:
   - **Apex (`@`)**: add a `CNAME` record pointing to `cname.vercel-dns.com` (Cloudflare CNAME flattens the apex automatically).
   - **`www`**: add a `CNAME` record pointing to `cname.vercel-dns.com`.
4. Vercel verifies the domain and provisions SSL automatically.

### 3. Production Stripe webhook

1. In Stripe Dashboard → Developers → Webhooks, add an endpoint:
   - URL: `https://size-asset.com/api/webhooks/stripe`
   - Events: `payment_intent.succeeded`, `payment_intent.payment_failed`
2. Copy the signing secret into Vercel’s `STRIPE_WEBHOOK_SECRET` and redeploy.

### 4. Apple Pay domain verification (optional)

If you want Apple Pay in production, register `size-asset.com` in Stripe Dashboard under **Settings → Payment method domains** and complete the domain verification.

### Alternative: Cloudflare Pages

If you prefer to keep everything on Cloudflare, you can host on [Cloudflare Pages](https://pages.cloudflare.com):

1. Install the adapter:
   ```bash
   npm install --save-dev @cloudflare/next-on-pages wrangler
   ```
2. In Cloudflare Pages dashboard:
   - Build command: `npx @cloudflare/next-on-pages@latest`
   - Build output directory: `.vercel/output/static`
3. Add the same production env vars.
4. Add `size-asset.com` as a custom domain in Pages.
