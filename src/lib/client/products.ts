import type { Product } from "@/types";

export function getProductHref(product: Product) {
  return `/shop/${product.categorySlug}/${product.slug}`;
}

export function getDefaultSize(product: Product) {
  return product.sizes.includes("M") ? "M" : product.sizes[0];
}
