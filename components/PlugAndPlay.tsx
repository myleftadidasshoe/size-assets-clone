"use client";

import Link from "next/link";
import Image from "next/image";

export function PlugAndPlay() {
  return (
    <section className="w-full px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1600px] text-center">
        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Drag. Drop. Plug and play.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-black/60 md:text-lg">
          Fuel your creative process with our ready-to-use digital assets. Simply upload the media, adjust details to fit your style, and export in minutes.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl bg-black/5 p-6 text-left">
            <Image
              src="https://picsum.photos/seed/background-options/800/600"
              alt="Background options"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
              unoptimized
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="relative z-10 text-lg font-semibold text-white">Background options</span>
          </div>

          <div className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl bg-black/5 p-6 text-left">
            <Image
              src="https://picsum.photos/seed/camera-zoom/800/600"
              alt="Camera Zoom"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
              unoptimized
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="relative z-10 text-lg font-semibold text-white">Camera Zoom</span>
          </div>

          <div className="flex aspect-[4/3] flex-col justify-between rounded-2xl bg-black p-6 text-left text-white md:aspect-auto">
            <p className="text-lg font-medium leading-snug md:text-xl">
              Every Size Asset is optimized for Adobe Creative Cloud and built to industry standards.
            </p>
            <Link
              href="/features"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-white/90"
            >
              Find out more
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
