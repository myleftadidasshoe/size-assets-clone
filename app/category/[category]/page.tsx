import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

const validCategories = ["motion", "mockups", "music", "bundles", "features"];

export async function generateStaticParams() {
  return validCategories.map((category) => ({ category }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const decoded = decodeURIComponent(category).toLowerCase();
  if (!validCategories.includes(decoded)) notFound();

  const filtered = products.filter(
    (p) => p.category.toLowerCase() === decoded
  );

  return (
    <div className="mx-auto w-full max-w-[1600px] px-4 py-16 md:px-6 md:py-24">
      <h1 className="text-4xl font-semibold capitalize tracking-tight md:text-6xl">
        {decoded}
      </h1>
      {filtered.length === 0 ? (
        <p className="mt-8 text-black/60">No products in this category yet.</p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
