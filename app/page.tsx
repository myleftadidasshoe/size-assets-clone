import { HeroSlider } from "@/components/HeroSlider";
import { ProductSection } from "@/components/ProductSection";
import { FeaturedProduct } from "@/components/FeaturedProduct";
import { PlugAndPlay } from "@/components/PlugAndPlay";
import { AssetsInUse } from "@/components/AssetsInUse";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  showcaseSlugs,
  topPicksSlugs,
  bundleSlugs,
  musicSlugs,
} from "@/lib/products";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSlider />
      <ScrollReveal>
        <ProductSection
          title="Website showcase"
          slugs={showcaseSlugs}
          viewAllHref="/category/motion"
          viewAllLabel="View all motion"
        />
      </ScrollReveal>
      <ScrollReveal>
        <ProductSection
          title="Top motion picks"
          slugs={topPicksSlugs}
          viewAllHref="/category/motion"
          viewAllLabel="View all motion"
          variant="top-picks"
        />
      </ScrollReveal>
      <ScrollReveal>
        <FeaturedProduct />
      </ScrollReveal>
      <ScrollReveal>
        <ProductSection
          title="Hot bundles"
          slugs={bundleSlugs}
          viewAllHref="/category/bundles"
          viewAllLabel="View all bundles"
        />
      </ScrollReveal>
      <ScrollReveal>
        <PlugAndPlay />
      </ScrollReveal>
      <ScrollReveal>
        <ProductSection
          title="Fresh tracks"
          slugs={musicSlugs}
          viewAllHref="/category/music"
          viewAllLabel="View all music assets"
        />
      </ScrollReveal>
      <ScrollReveal>
        <AssetsInUse />
      </ScrollReveal>
    </div>
  );
}
