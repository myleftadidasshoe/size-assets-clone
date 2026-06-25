"use client";

import Image from "next/image";

const items = [
  "https://picsum.photos/seed/assets-use-1/600/400",
  "https://picsum.photos/seed/assets-use-2/600/400",
  "https://picsum.photos/seed/assets-use-3/600/400",
  "https://picsum.photos/seed/assets-use-4/600/400",
];

export function AssetsInUse() {
  return (
    <section className="w-full px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="text-center text-3xl font-semibold tracking-tight md:text-5xl">
          Assets in use
        </h2>
        <div className="mt-10 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {items.map((src, idx) => (
            <div
              key={idx}
              className="group relative aspect-[3/2] w-72 flex-shrink-0 overflow-hidden rounded-2xl bg-black/5"
            >
              <Image
                src={src}
                alt={`Asset example ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="288px"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
