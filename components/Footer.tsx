"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-black/5 bg-[#f5f5f5] px-4 py-16 md:px-6">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm font-semibold">Subscribe to our newsletter for more inspiration.</h3>
            <form
              className="flex flex-col gap-3"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <label htmlFor="newsletter" className="text-xs font-medium opacity-60">
                Email
              </label>
              <input
                id="newsletter"
                type="email"
                placeholder="your.mail@whatever.com"
                className="rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-black/30"
              />
              <p className="text-xs opacity-60">
                Receive premium updates and exclusive offers directly in your inbox.
              </p>
              <button
                type="submit"
                className="mt-1 flex h-10 items-center justify-center rounded-full bg-black text-sm font-medium text-white transition-colors hover:bg-black/80"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="lg:col-span-3">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide opacity-40">
                  Shop
                </p>
                <ul className="flex flex-col gap-2 text-sm opacity-80">
                  <li><Link href="/category/motion" className="hover:opacity-60">Motion</Link></li>
                  <li><Link href="/category/mockups" className="hover:opacity-60">Mockups</Link></li>
                  <li><Link href="/category/music" className="hover:opacity-60">Music</Link></li>
                  <li><Link href="/category/bundles" className="hover:opacity-60">Bundles</Link></li>
                  <li><Link href="/features" className="hover:opacity-60">Features</Link></li>
                </ul>
              </div>
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide opacity-40">
                  Company
                </p>
                <ul className="flex flex-col gap-2 text-sm opacity-80">
                  <li><Link href="/about" className="hover:opacity-60">About</Link></li>
                  <li><Link href="/licences" className="hover:opacity-60">Licences</Link></li>
                  <li><Link href="/terms-and-conditions" className="hover:opacity-60">Terms & Conditions</Link></li>
                  <li><Link href="/privacy-policy" className="hover:opacity-60">Privacy Policy</Link></li>
                  <li><Link href="/eu-projekt" className="hover:opacity-60">NextGenEU</Link></li>
                </ul>
              </div>
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-wide opacity-40">
                  Follow
                </p>
                <ul className="flex flex-col gap-2 text-sm opacity-80">
                  <li>
                    <a href="https://www.instagram.com/sizeassets" target="_blank" rel="noreferrer" className="hover:opacity-60">
                      Instagram
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-8 text-xs opacity-60 md:flex-row">
          <p>© 2026, Size Assets. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="h-5 w-10 rounded bg-black/10" />
            <span className="h-5 w-10 rounded bg-black/10" />
            <span className="h-5 w-10 rounded bg-black/10" />
          </div>
        </div>
      </div>
    </footer>
  );
}
