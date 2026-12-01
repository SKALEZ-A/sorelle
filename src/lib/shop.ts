import { palette } from "@/lib/site";
import type { Product } from "@/types";

export const PAGE_SIZE = 12;
export const PRICE_STEP = 1000;
export const PRICE_MAX = 100000;

export const shopSizes = ["XS", "S", "M", "L", "XL", "XXL"];
export const shopColors = Object.values(palette);

export const sortOptions = [
  { value: "popular", label: "Most Popular" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

export type ShopFilters = {
  category: string | null;
  price: [number, number];
  sizes: string[];
  colors: string[];
  sort: SortValue;
};

export const defaultFilters = (category: string | null = null): ShopFilters => ({
  category,
  price: [0, PRICE_MAX],
  sizes: [],
  colors: [],
  sort: "popular",
});

export function filterProducts(products: Product[], f: ShopFilters) {
  const [min, max] = f.price;
  return products.filter(
    (p) =>
      (!f.category || p.categorySlug === f.category) &&
      p.price >= min &&
      (max >= PRICE_MAX || p.price <= max) &&
      (f.sizes.length === 0 || p.sizes.some((s) => f.sizes.includes(s))) &&
      (f.colors.length === 0 || p.colors.some((c) => f.colors.includes(c.name))),
  );
}

export function sortProducts(products: Product[], sort: SortValue) {
  const list = [...products];
  switch (sort) {
    case "newest":
      return list.sort((a, b) => Number(b.badge === "new") - Number(a.badge === "new"));
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "rating":
      return list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    default:
      return list;
  }
}
