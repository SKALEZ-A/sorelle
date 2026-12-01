import type { Category, Collection, NavLink, ProductColor } from "@/types";

export const siteConfig = {
  name: "SORELLE",
  tagline: "Style & Beauty",
  description:
    "SORELLE is more than a brand — it's a sisterhood. Trendy fashion, chic designs and beauty essentials for every woman.",
  slogan: "Two Cousins. One Vision. Endless Possibilities.",
  announcement: {
    left: "Free Shipping on Orders Over $100",
    center: ["Trendy Fashion", "Quality Beauty", "For Every Woman"],
    right: "Worldwide Shipping",
  },
  currency: { code: "NGN", locale: "en-NG" },
  shippingReturns: [
    "Orders are processed within 1–2 business days.",
    "Delivery across Nigeria in 2–5 business days; international delivery in 7–14 business days.",
    "Hassle-free returns within 7 days of delivery. Items must be unworn with tags attached.",
  ],
  social: {
    instagram: "#",
    tiktok: "#",
    facebook: "#",
    pinterest: "#",
  },
};

export const categories = [
  { slug: "tops-blouses", name: "Tops & Blouses", subcategories: ["baddie tops", "basic tops", "two-pieces"] },
  { slug: "dresses", name: "Dresses", subcategories: ["midi dresses", "mini dresses", "bodycon"] },
  { slug: "bottoms", name: "Bottoms", subcategories: ["trousers", "skirts"] },
  { slug: "sets", name: "Sets", subcategories: ["co-ord sets", "two-pieces"] },
  { 
    slug: "lashes", 
    name: "Lashes", 
    subcategories: ["cat eye set", "wispy set", "volume set", "classic set", "lashes under 10k", "lashes under 5k"] 
  },
  { slug: "accessories", name: "Accessories", subcategories: ["glasses", "jewelry", "bags"] },
  { slug: "beauty", name: "Beauty", subcategories: ["skincare", "makeup"] },
];

/** Collection cards on the home page. */
export const collections: Collection[] = [
  { name: "Dresses", href: "/shop/dresses", image: "/images/categories/dresses.jpg" },
  { name: "Two Pieces", href: "/shop/sets", image: "/images/categories/two-pieces.jpg" },
  { name: "Lashes", href: "/shop/lashes", image: "/images/categories/lashes.jpg" },
  { name: "Trousers/Bottoms", href: "/shop/bottoms", image: "/images/categories/trousers-bottoms.jpg" },
  { name: "Tops & Blouses", href: "/shop/tops-blouses", image: "/images/categories/tops.jpg" },
  { name: "Accessories", href: "/shop/accessories", image: "/images/categories/accessories.jpg" },
];

/** Shared colour palette — product colours and the shop colour filter use these names. */
export const palette = {
  Brown: { name: "Brown", hex: "#5e3123" },
  Pink: { name: "Pink", hex: "#e8708f" },
  Nude: { name: "Nude", hex: "#ecd5c3" },
  Black: { name: "Black", hex: "#111111" },
  White: { name: "White", hex: "#ffffff" },
  Blush: { name: "Blush", hex: "#f4c9cf" },
} satisfies Record<string, ProductColor>;

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "All Products", href: "/shop" },
      ...categories.map((c) => ({ label: c.name, href: `/shop/${c.slug}` })),
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavLink[] = mainNav.map(({ label, href }) => ({ label, href }));
