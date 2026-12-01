import { palette } from "@/lib/site";
import type { Product } from "@/types";

// Sample products taken from the design mockups — replaced with database-backed products.
// This file now serves as a fallback/backup if the database is unavailable.
// Product images live in /public/images/products. Colour names must come from `palette`.
const img = (name: string) => `/images/products/${name}.jpg`;
const { Brown, Pink, Nude, Black, White, Blush } = palette;

const clothingSizes = ["XS", "S", "M", "L", "XL"];
const extendedSizes = [...clothingSizes, "XXL"];
const oneSize = ["One Size"];

const defaultDetails = [
  { label: "Material", value: "Premium polyester blend" },
  { label: "Fit", value: "True to size" },
  { label: "Care", value: "Hand wash cold, dry flat" },
];

// Fallback products - used only if database is unavailable
export const fallbackProducts: Product[] = [
  {
    id: "ruffle-off-shoulder-top",
    slug: "ruffle-off-shoulder-top",
    name: "Ruffle Off-Shoulder Top",
    categorySlug: "tops-blouses",
    price: 25000,
    compareAtPrice: 32000,
    rating: 4.8,
    reviewCount: 124,
    description:
      "Make a statement with our Ruffle Off-Shoulder Top. Designed for the modern, confident woman, this top blends elegance with a touch of playfulness. Perfect for brunch dates, vacations, or any occasion where you want to stand out.",
    colors: [Pink, Brown, Black],
    sizes: clothingSizes,
    images: [1, 6, 2, 3, 4, 5].map((n) => img(`ruffle-off-shoulder-${n}`)),
    details: defaultDetails,
    badge: "new",
    inStock: true,
  },
  {
    id: "corset-detail-top",
    slug: "corset-detail-top",
    name: "Corset Detail Top",
    categorySlug: "tops-blouses",
    price: 26000,
    rating: 4.9,
    reviewCount: 102,
    description:
      "Sculpted corset-style top with boning and front hook detail for a cinched, elegant silhouette.",
    colors: [Brown, Nude, Black],
    sizes: clothingSizes,
    images: [img("corset-detail-1"), img("corset-detail-2")],
    details: defaultDetails,
    badge: "best-seller",
    inStock: true,
  },
  {
    id: "tie-front-midi-dress",
    slug: "tie-front-midi-dress",
    name: "Tie Front Midi Dress",
    categorySlug: "dresses",
    price: 42000,
    rating: 4.7,
    reviewCount: 77,
    description:
      "A figure-hugging midi dress with a tie-front bodice — polished enough for events, easy enough for weekends.",
    colors: [Pink, Nude, Brown],
    sizes: clothingSizes,
    images: [img("tie-front-midi-dress-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "wide-leg-trousers",
    slug: "wide-leg-trousers",
    name: "Wide Leg Trousers",
    categorySlug: "bottoms",
    price: 36000,
    rating: 4.6,
    reviewCount: 69,
    description: "High-waisted, flowing wide-leg trousers that elongate the legs and pair with everything.",
    colors: [Blush, Brown, Black],
    sizes: extendedSizes,
    images: [img("wide-leg-trousers-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "linen-co-ord-set",
    slug: "linen-co-ord-set",
    name: "Linen Co-ord Set",
    categorySlug: "sets",
    price: 52000,
    rating: 4.8,
    reviewCount: 51,
    description: "Breathable linen shirt and wide-leg trouser set — effortless, chic and made for warm days.",
    colors: [Pink, Brown, White, Nude],
    sizes: extendedSizes,
    images: [img("linen-co-ord-set-1")],
    details: [{ label: "Material", value: "Linen blend" }, ...defaultDetails.slice(1)],
    badge: "new",
    inStock: true,
  },
  {
    id: "floral-mini-dress",
    slug: "floral-mini-dress",
    name: "Floral Mini Dress",
    categorySlug: "dresses",
    price: 38000,
    rating: 4.6,
    reviewCount: 43,
    description: "A flirty two-piece-look mini dress in a bold floral print with a structured bustier top.",
    colors: [Blush, Nude, Black],
    sizes: clothingSizes,
    images: [img("floral-mini-dress-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "halter-neck-top",
    slug: "halter-neck-top",
    name: "Halter Neck Top",
    categorySlug: "tops-blouses",
    price: 24000,
    rating: 4.5,
    reviewCount: 38,
    description: "Twisted halter neck top with a keyhole cut-out — your new go-to with denim.",
    colors: [Pink, White, Black],
    sizes: clothingSizes,
    images: [img("halter-neck-top-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "cluster-lashes",
    slug: "cluster-lashes",
    name: "Cluster Lashes (10mm–16mm)",
    categorySlug: "lashes",
    price: 16000,
    rating: 4.9,
    reviewCount: 210,
    description:
      "Premium, lightweight cluster lashes for a fluffy, natural-to-glam finish. Reusable with proper care.",
    colors: [Black, Brown],
    sizes: ["10mm", "12mm", "14mm", "16mm"],
    images: [img("cluster-lashes-1")],
    details: [
      { label: "Material", value: "Premium synthetic fibre" },
      { label: "Wear", value: "Reusable up to 10 times" },
    ],
    badge: "best-seller",
    inStock: true,
  },
  {
    id: "one-shoulder-bodycon",
    slug: "one-shoulder-bodycon",
    name: "One Shoulder Bodycon",
    categorySlug: "dresses",
    price: 34000,
    rating: 4.7,
    reviewCount: 57,
    description: "A sleek one-shoulder bodycon dress with side ruching that flatters every curve.",
    colors: [Nude, Brown, Black],
    sizes: extendedSizes,
    images: [img("one-shoulder-bodycon-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "sorelle-handbag",
    slug: "sorelle-handbag",
    name: "SORELLE Handbag",
    categorySlug: "accessories",
    price: 48000,
    rating: 4.8,
    reviewCount: 34,
    description: "Structured top-handle handbag with gold-tone hardware — the perfect finishing touch.",
    colors: [Pink, Nude, Brown],
    sizes: oneSize,
    images: [img("sorelle-handbag-1")],
    details: [{ label: "Material", value: "Vegan leather" }],
    badge: "new",
    inStock: true,
  },
  {
    id: "beauty-essentials-set",
    slug: "beauty-essentials-set",
    name: "Beauty Essentials Set",
    categorySlug: "beauty",
    price: 32000,
    rating: 4.6,
    reviewCount: 48,
    description: "Cleanser, toner, serum and moisturiser — everything you need for a glowing daily routine.",
    colors: [Pink],
    sizes: oneSize,
    images: [img("beauty-essentials-set-1")],
    details: [{ label: "Includes", value: "Cleanser, toner, serum, moisturiser, lip balm" }],
    inStock: true,
  },
  {
    id: "ruffle-mini-skirt",
    slug: "ruffle-mini-skirt",
    name: "Ruffle Mini Skirt",
    categorySlug: "bottoms",
    price: 27000,
    rating: 4.3,
    reviewCount: 29,
    description: "Asymmetric ruffle mini skirt with a wrap-effect front.",
    colors: [Blush, Brown, Black],
    sizes: clothingSizes,
    images: [img("ruffle-mini-skirt-1")],
    details: defaultDetails,
    inStock: false,
  },
  {
    id: "twist-front-crop-top",
    slug: "twist-front-crop-top",
    name: "Twist Front Crop Top",
    categorySlug: "tops-blouses",
    price: 24000,
    rating: 4.7,
    reviewCount: 86,
    description:
      "A flattering twist-front crop top with a sweetheart neckline and puff sleeves — effortlessly feminine from day to night.",
    colors: [Pink],
    sizes: clothingSizes,
    images: [img("twist-front-crop-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "off-shoulder-ruched-top",
    slug: "off-shoulder-ruched-top",
    name: "Off-Shoulder Ruched Top",
    categorySlug: "tops-blouses",
    price: 23000,
    rating: 4.6,
    reviewCount: 64,
    description:
      "Soft ruched bodice with layered ruffle sleeves — a romantic piece made for sunny days and special moments.",
    colors: [Pink, White],
    sizes: clothingSizes,
    images: [img("off-shoulder-ruched-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "bow-tie-top",
    slug: "bow-tie-top",
    name: "Bow Tie Top",
    categorySlug: "tops-blouses",
    price: 22000,
    rating: 4.7,
    reviewCount: 58,
    description: "A playful strapless top finished with an oversized front bow. Chic, bold and fun.",
    colors: [Brown, Black],
    sizes: clothingSizes,
    images: [img("bow-tie-1")],
    details: defaultDetails,
    inStock: true,
  },
  {
    id: "hybrid-lashes",
    slug: "hybrid-lashes",
    name: "Hybrid Lashes",
    categorySlug: "lashes",
    price: 18000,
    rating: 4.9,
    reviewCount: 95,
    description: "A perfect blend of classic and volume lashes for a fuller, yet natural look.",
    colors: [Black],
    sizes: ["One Size"],
    images: [img("hybrid-lashes-1")],
    details: [{ label: "Material", value: "Premium synthetic fibre" }],
    inStock: true,
  },
  {
    id: "volume-lashes",
    slug: "volume-lashes",
    name: "Volume Lashes",
    categorySlug: "lashes",
    price: 20000,
    rating: 4.8,
    reviewCount: 110,
    description: "Full, dramatic volume lashes for a high-impact, glamorous look.",
    colors: [Black],
    sizes: ["One Size"],
    images: [img("volume-lashes-1")],
    details: [{ label: "Material", value: "Premium synthetic fibre" }],
    inStock: true,
  },
  {
    id: "wispy-lashes",
    slug: "wispy-lashes",
    name: "Wispy Lashes",
    categorySlug: "lashes",
    price: 17000,
    rating: 4.7,
    reviewCount: 88,
    description: "Fluffy, textured wispy lashes for a soft and romantic finish.",
    colors: [Black],
    sizes: ["One Size"],
    images: [img("wispy-lashes-1")],
    details: [{ label: "Material", value: "Premium synthetic fibre" }],
    inStock: true,
  },

];

// Fallback functions - used only if database is unavailable
export function getFallbackProductById(id: string) {
  return fallbackProducts.find((p) => p.id === id);
}

export function getFallbackProductBySlug(slug: string) {
  return fallbackProducts.find((p) => p.slug === slug);
}

export function getFallbackProductsByCategory(categorySlug: string) {
  return fallbackProducts.filter((p) => p.categorySlug === categorySlug);
}

export function getFallbackRelatedProducts(product: Product, limit = 4) {
  const others = fallbackProducts.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.categorySlug === product.categorySlug);
  const rest = others.filter((p) => p.categorySlug !== product.categorySlug);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getProductHref(product: Product) {
  return `/shop/${product.categorySlug}/${product.slug}`;
}

export function getDefaultSize(product: Product) {
  return product.sizes.includes("M") ? "M" : product.sizes[0];
}
