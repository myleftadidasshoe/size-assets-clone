export type LicenseOption = {
  label: string;
  price: number;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  shortDescription: string;
  formats: string;
  software: string;
  licenseOptions: LicenseOption[];
  image: string;
  video?: string;
  gallery: string[];
  relatedSlugs?: string[];
};

function licenseFromBase(price: number): LicenseOption[] {
  return [
    { label: "Individual", price },
    { label: "Commercial", price: price + 50 },
    { label: "Commercial+", price: price + 100 },
  ];
}

const raw: (Omit<Product, "licenseOptions"> & { licenseOptions?: string[] | { name?: string; option?: string; label?: string; price?: number; price_eur?: number }[] })[] = [
  {
    slug: "pop-out",
    name: "Pop Out",
    category: "Motion",
    price: 49,
    shortDescription: "Create bold motion with frames that pop out, push forward, and grab attention — perfect for reels, promos, portfolios, and brand presentations.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE027-Curated-Poster.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE027-Media-Poster.png", "https://size-assets.com/wp-content/uploads/2026/06/AE027-Quick-Guide.png"],
    relatedSlugs: ["cinematic-orb-one", "rotating-cube", "tv-show-one", "cine-grid-one"],
  },
  {
    slug: "vertigo-four",
    name: "Vertigo Four",
    category: "Motion",
    price: 49,
    shortDescription: "Give your work a bold motion look with smooth animated transitions and seamless loops — ideal for reels, promos, portfolios, and presentations.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE004-Curated-Poster.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE004-Quick-Guide.png"],
    relatedSlugs: ["pop-out", "recap-two", "machine"],
  },
  {
    slug: "recap-one",
    name: "Recap One",
    category: "Motion",
    price: 59,
    shortDescription: "Create a fast, polished recap reel with modular scenes, clean typography, and paced motion — designed to showcase work attractively and efficiently.",
    formats: "Vertical – 9×16",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/11/AE074_9x16_thumbnail_cover.jpg",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/11/AE074_4x5_thumbnail_cover.jpg"],
    relatedSlugs: ["cine-grid-one", "jump-rope-one"],
  },
  {
    slug: "recap-two",
    name: "Recap Two",
    category: "Motion",
    price: 69,
    shortDescription: "Create a streamlined recap reel with modular cuts, bold type, and purposeful pacing — built to showcase your work attractively and efficiently.",
    formats: "Vertical – 9×16",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/11/AE075_4x5_thumbnail_cover_new.jpg",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/11/AE075_9x16_thumbnail_cover.jpg"],
    relatedSlugs: ["distorted-orb", "vertigo-three"],
  },
  {
    slug: "card-deck",
    name: "Card Deck",
    category: "Motion",
    price: 59,
    shortDescription: "Rotate through bold visuals with a spinning card-deck transition and dynamic sequencing perfect for promos, showreels, or motion design projects.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/07/AE053-%E2%80%94-Card-Deck-Video-thumbnail.jpg",
    gallery: [],
    licenseOptions: [
      { label: "Individual", price: 59 },
      { label: "Commercial", price: 109 },
      { label: "Commercial+", price: 159 },
    ],
    relatedSlugs: ["spinning-wheel-four", "tv-show-two", "vertigo-one", "cine-grid-two"],
  },
  {
    slug: "universe-one",
    name: "Universe One",
    category: "Motion",
    price: 69,
    shortDescription: "Create a bold impression with a sleek copy layout, opening gate transition, and a rhythmic image sequence synced to the music.",
    formats: "Square – 1×1, Portrait – 4×5, Vertical – 9×16, Landscape – 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/07/AE056-%E2%80%94-Universe-One-Video-thumbnail-.jpg",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/07/Motion_options_2.jpg"],
    relatedSlugs: ["tv-show-four", "jump-rope-two", "vertigo-one", "tv-show-two"],
  },
  {
    slug: "blurred-orb",
    name: "Blurred Orb",
    category: "Motion",
    price: 59,
    shortDescription: "Create atmospheric visuals with a blurred orb transition and rhythmic image sequencing.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/07/AE052-%E2%80%94-Blured-Orb-Video-thumbnail-.jpg",
    gallery: [],
    relatedSlugs: ["spinning-wheel-two", "jump-rope-two", "cine-grid-two", "machine"],
  },
  {
    slug: "machine",
    name: "Machine",
    category: "Motion",
    price: 69,
    shortDescription: "Build strong motion with conveyor belt transitions and dynamic image sequencing — perfect for promos, cinematic visuals, and professional motion design work.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/07/AE058-%E2%80%94-Machine-Video-thumbnail.jpg",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/07/Motion_options_machine.jpg"],
    relatedSlugs: ["bento-one", "tv-show-three", "spinning-wheel-three", "blurred-orb", "cine-grid-one"],
  },
  {
    slug: "jump-rope-one",
    name: "Jump Rope One",
    category: "Motion",
    price: 49,
    shortDescription: "Add a fresh sense of movement with jumping transitions, rope-like arcs, and smooth animated loops — great for promos, portfolios, social videos, and presentations.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE013-Curated-Poster.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE013-Media-Poster.png", "https://size-assets.com/wp-content/uploads/2026/06/AE013-Quick-Guide.png"],
    relatedSlugs: ["card-deck", "railway-one", "flipping-frame-three", "circle"],
  },
  {
    slug: "jump-rope-two",
    name: "Jump Rope Two",
    category: "Motion",
    price: 49,
    shortDescription: "Build lively visuals that skip, swing, and move with a steady jump rope beat — ideal for reels, campaigns, product highlights, and brand decks.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE014-Curated-Poster.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE014-Media-Poster.png", "https://size-assets.com/wp-content/uploads/2026/06/AE014-Quick-Guide.png"],
    relatedSlugs: ["bento-two", "tv-show-four", "spinning-wheel-one", "card-deck", "cine-grid-one"],
  },
  {
    slug: "railway-one",
    name: "Railway One",
    category: "Motion",
    price: 49,
    shortDescription: "Build dynamic visuals with track-style motion, smooth transitions, and a strong sense of direction — made for portfolios, promos, reels, and brand decks.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE019-Curated-Poster.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE019-Media-Poster.png", "https://size-assets.com/wp-content/uploads/2026/06/AE019-Quick-Guide.png"],
    relatedSlugs: ["flipping-frame-three", "cinematic-orb-one", "spinning-wheel-three", "flipping-frame-two"],
  },
  {
    slug: "side-to-side",
    name: "Side to Side",
    category: "Motion",
    price: 49,
    shortDescription: "Create clean motion with a smooth side-to-side slide, seamless frame changes, and a steady visual rhythm — ideal for portfolios, promos, reels, and brand presentations.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE006-Curated-Poster-scaled.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE006-Quick-Guide.png"],
    relatedSlugs: ["bento-four", "bento-one", "tv-show-two", "vertical-slider-one"],
  },
  {
    slug: "vertigo-one",
    name: "Vertigo One",
    category: "Motion",
    price: 49,
    shortDescription: "Design standout visuals with seamless animated frames and a smooth flow — great for portfolios, promos, reels, and brand presentations.",
    formats: "1×1, 4×3, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE001-Vertigo-One-Curated-Poster-scaled.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE001-Vertigo-One-Media-Poster.png", "https://size-assets.com/wp-content/uploads/2026/06/AE001-Vertigo-One-Quick-Guide.png"],
    relatedSlugs: ["bento-three", "spinning-wheel-four", "universe-one", "jump-rope-two"],
  },
  {
    slug: "wave-frames-one",
    name: "Wave Frames One",
    category: "Motion",
    price: 49,
    shortDescription: "Create smooth motion with flowing wave frames, soft movement, and seamless transitions — perfect for reels, promos, portfolios, and brand presentations.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2026/06/AE015-Curated-Poster.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2026/06/AE015-Media-Poster.png", "https://size-assets.com/wp-content/uploads/2026/06/AE015-Quick-Guide.png"],
    relatedSlugs: ["index-scroll", "card-deck", "jump-rope-one", "tv-show-two"],
  },
  {
    slug: "cine-grid-one",
    name: "Cine Grid One",
    category: "Motion",
    price: 59,
    shortDescription: "Arrange your visuals with bold grid transitions, sleek copy layout, and rhythmic image sequencing designed for promos, showreels, or cinematic motion work.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/07/AE057-%E2%80%94-Cine-Grid-One-Thumbnail-Video.jpg",
    gallery: [],
    relatedSlugs: ["vertical-slider-one", "distorted-orb", "rotating-cube", "flipping-frame-three"],
  },
  {
    slug: "distorted-orb",
    name: "Distorted Orb",
    category: "Motion",
    price: 59,
    shortDescription: "Create immersive visuals with warped orb transitions, sleek copy layout, and rhythmic image sequencing. Includes modern distortion effects and dynamic movement.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/07/AE051%E2%80%94Distorded-Orb-Video-thumbnail-.jpg",
    gallery: [],
    relatedSlugs: ["tv-show-one", "spinning-wheel-four", "poster-showcase", "side-to-side"],
  },
  {
    slug: "recap-three",
    name: "Recap Three",
    category: "Motion",
    price: 49,
    shortDescription: "Craft a crisp recap reel using smart scene blocks, clear hierarchy, and momentum-driven motion — perfect for presenting projects with impact and speed.",
    formats: "Vertical – 9×16",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/11/AE076_4x5_thumbnail_cover.jpg",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/11/AE076_9x16_thumbnail_cover.jpg"],
    relatedSlugs: ["vertigo-four", "colors-showcase-two", "robot-arm", "flipping-frame-two"],
  },
  {
    slug: "random-slides",
    name: "Random Slides",
    category: "Motion",
    price: 69,
    shortDescription: "Create striking visuals with randomized slide transitions, sleek copy layouts, and rhythmic image sequencing — ideal for reels and motion design presentations.",
    formats: "1×1, 4×3, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/09/AE021-%E2%80%94-Random-Slides-Thumbnail-poster.png",
    gallery: [],
    licenseOptions: [
      { label: "Individual", price: 69 },
      { label: "Commercial", price: 119 },
      { label: "Commercial+", price: 199 },
    ],
    relatedSlugs: ["tv-show-four", "beyond-depth", "vertigo-one", "jump-rope-two"],
  },
  {
    slug: "spinning-wheel-one",
    name: "Spinning Wheel One",
    category: "Motion",
    price: 69,
    shortDescription: "Create dynamic flow with rotating wheel transitions and rhythmic image sequencing designed for promos, reels, and motion design work.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/09/AE034-%E2%80%94-Spinning-Wheel-One-Thumbnail-Poster.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/07/Motion_options_2.jpg"],
    relatedSlugs: ["bento-one", "vertigo-three", "blurred-orb", "tv-show-two"],
  },
  {
    slug: "cinematic-orb-two",
    name: "Cinematic Orb Two",
    category: "Motion",
    price: 59,
    shortDescription: "Create immersive visuals with sweeping orb reveals, clean copy layout, and fluid image sequencing made for promos, showreels, or motion design work.",
    formats: "1×1, 4×5, 9×16, 16×9",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/07/AE055-%E2%80%94-Cinematic-Orb-Two-Video-thumbnail.jpg",
    gallery: [],
    relatedSlugs: ["spinning-wheel-two", "recap-three", "recap-one", "spinning-wheel-four"],
  },
  {
    slug: "bento-bundle",
    name: "Bento Bundle",
    category: "Bundles",
    price: 149,
    shortDescription: "Bring structure and style with bento-inspired motion, sleek grid animations, and fluid visuals — crafted for portfolios, promos, reels and showcases.",
    formats: "—",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/09/BU003-%E2%80%94-Thumbnail.jpg",
    gallery: [],
    relatedSlugs: ["flipping-frame-bundle", "spinning-wheel-bundle", "smooth-slide-bundle", "basement-beats-bundle"],
  },
  {
    slug: "epic-display-bundle",
    name: "Epic Display Bundle",
    category: "Bundles",
    price: 219,
    shortDescription: "Highlight projects powerfully with dramatic displays, smooth frame animations, and stylish motion — perfect for portfolios, promos, reels, and visual showcases.",
    formats: "—",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/09/BU008-%E2%80%94-Thumbnail.jpg",
    gallery: [],
    relatedSlugs: ["cinematic-bundle", "showcase-pro-bundle", "tv-show-bundle", "basement-beats-bundle"],
  },
  {
    slug: "tv-show-bundle",
    name: "TV Show Bundle",
    category: "Bundles",
    price: 289,
    shortDescription: "Showcase content uniquely with animated television frames, retro-inspired motion, and stylish layouts — ideal for portfolios, promos, reels, and brand presentations.",
    formats: "—",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/09/BU002-%E2%80%94Thumbnail.jpg",
    gallery: [],
    relatedSlugs: ["big-beautiful-bundle", "techno-grooves-bundle", "epic-display-bundle", "industrial-drops-bundle"],
  },
  {
    slug: "smooth-slide-bundle",
    name: "Smooth Slide Bundle",
    category: "Bundles",
    price: 189,
    shortDescription: "Deliver seamless motion with stylish slide effects, polished frames, and modern layouts — crafted for portfolios, promos, reels, and creative showcases.",
    formats: "—",
    software: "AfterEffects (v.23 or higher)",
    image: "https://size-assets.com/wp-content/uploads/2025/09/BU012-%E2%80%94-Thumbnail.jpg",
    gallery: [],
    relatedSlugs: ["super-case-bundle", "spinning-wheel-bundle", "power-move-bundle", "epic-display-bundle"],
  },
  {
    slug: "decameron",
    name: "Decameron",
    category: "Music",
    price: 29,
    shortDescription: "Unleash gritty energy with electronic fusion, aggressive synth pulses, and raw beats. Perfect for promos, cinematic visuals, or projects that need explosive attitude and underground edge.",
    formats: "WAV, MP3, Stems",
    software: "Any DAW",
    image: "https://size-assets.com/wp-content/uploads/2025/09/MS001-%E2%80%94-Decameron-cover.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/09/Music_stems.png", "https://size-assets.com/wp-content/uploads/2025/09/music_software_compatiblitiy.png"],
    relatedSlugs: ["run", "machine-gun", "save-me", "berlin"],
  },
  {
    slug: "bounceback",
    name: "Bounceback",
    category: "Music",
    price: 29,
    shortDescription: "Drive your project with energetic drum and bass fused with UK garage — rolling basslines and sharp drum breaks perfect for videos needing club energy.",
    formats: "WAV, MP3, Stems",
    software: "Any DAW",
    image: "https://size-assets.com/wp-content/uploads/2025/09/MS002-%E2%80%94-Bounceback-cover.png",
    gallery: [],
    relatedSlugs: ["aria", "call-me-jeff", "run", "loveparade"],
  },
  {
    slug: "run",
    name: "Run",
    category: "Music",
    price: 29,
    shortDescription: "Run hits with raw synth layers, punchy beats, and atmospheric textures made to drive motion, promos, or visuals with gritty energy.",
    formats: "WAV, MP3, Stems",
    software: "GarageBand, Logic Pro, FL Studio, Pro Tools, Adobe Audition, Ableton Live",
    image: "https://size-assets.com/wp-content/uploads/2025/09/MS008-%E2%80%94-Run-cover.png",
    gallery: ["https://size-assets.com/wp-content/uploads/2025/09/Music_stems.png", "https://size-assets.com/wp-content/uploads/2025/09/music_software_compatiblitiy.png"],
    licenseOptions: [
      { label: "Individual", price: 29 },
      { label: "Commercial", price: 69 },
      { label: "Commercial+", price: 199 },
    ],
    relatedSlugs: ["uncut", "save-me", "berlin", "decameron"],
  },
  {
    slug: "call-me-jeff",
    name: "Call Me Jeff",
    category: "Music",
    price: 29,
    shortDescription: "Call Me Jeff delivers cinematic intensity with raw drum breaks, soaring synths, and underground textures perfect for visuals, promos, or any project craving dramatic energy and epic atmosphere.",
    formats: "WAV, MP3, Stems",
    software: "Any DAW",
    image: "https://size-assets.com/wp-content/uploads/2025/09/MS004-%E2%80%94-Call-Me-Jeff-cover.png",
    gallery: [],
    relatedSlugs: ["decameron", "bounceback", "berlin", "aria"],
  },
];

export const products: Product[] = raw.map((p) => ({
  ...p,
  video: `/videos/${p.slug}.mp4`,
  licenseOptions:
    (p.licenseOptions && Array.isArray(p.licenseOptions)
      ? p.licenseOptions.map((lo) => {
          if (typeof lo === "string") {
            const base = p.price;
            if (lo.toLowerCase().includes("commercial+")) return { label: "Commercial+", price: base + 100 };
            if (lo.toLowerCase().includes("commercial")) return { label: "Commercial", price: base + 50 };
            return { label: "Individual", price: base };
          }
          const label = (lo.label || lo.name || lo.option || "Individual").replace("Commercial +", "Commercial+");
          const price = lo.price ?? lo.price_eur ?? p.price;
          return { label, price };
        })
      : undefined) ?? licenseFromBase(p.price),
}));

export const productMap = new Map(products.map((p) => [p.slug, p]));

export const getProduct = (slug: string): Product | undefined => productMap.get(slug);

export const heroSlugs = [
  "pop-out",
  "vertigo-four",
  "recap-one",
  "recap-two",
  "card-deck",
  "universe-one",
  "blurred-orb",
];

export const showcaseSlugs = [
  "jump-rope-one",
  "jump-rope-two",
  "pop-out",
  "railway-one",
  "side-to-side",
  "vertigo-four",
  "vertigo-one",
  "wave-frames-one",
];

export const topPicksSlugs = [
  "recap-one",
  "cine-grid-one",
  "distorted-orb",
  "recap-three",
  "random-slides",
  "recap-two",
  "spinning-wheel-one",
  "cinematic-orb-two",
];

export const bundleSlugs = ["bento-bundle", "epic-display-bundle", "tv-show-bundle", "smooth-slide-bundle"];

export const musicSlugs = ["decameron", "bounceback", "run", "call-me-jeff"];

export const featuredSlug = "machine";
