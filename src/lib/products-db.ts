import { palette } from "@/lib/site";
import type { Product } from "@/types";
import { fallbackProducts as rawFallback } from "@/lib/products";
import { prisma as db } from "@/lib/db";
import {
  getAvailableProducts as getDbAvailableProducts,
  getProductBySlug as getDbProductBySlug,
  getProductsByCategory as getDbProductsByCategory,
  getRelatedProducts as getDbRelatedProducts,
} from "@/lib/db/products-prisma";

const { Brown, Pink, Nude, Black, White, Blush } = palette;

const clothingSizes = ["XS", "S", "M", "L", "XL"];

// We need to ensure fallbackProducts is exported as Product[]
export const fallbackProducts: Product[] = rawFallback;

// Convert database product to frontend Product type
function dbProductToFrontend(dbProduct: any): Product {
  return {
    id: dbProduct.id,
    slug: dbProduct.slug,
    name: dbProduct.name,
    categorySlug: dbProduct.category?.slug || "uncategorized",
    price: dbProduct.price,
    inStock: dbProduct.quantity > 0 && dbProduct.status === "available",
    description: dbProduct.description || "",
    colors: [Pink, Brown, Black], // Default colours - DB schema does not store colours yet
    sizes: clothingSizes, // Default sizes - DB schema does not store sizes yet
    images: dbProduct.images
      ?.sort((a: any, b: any) => a.sortOrder - b.sortOrder)
      .map((img: any) => img.imageUrl) || [],
    details: [], // To be added to database schema
    rating: 0, // To be added to database schema
    reviewCount: 0, // To be added to database schema
  };
}

export async function getProducts(): Promise<Product[]> {
  try {
    return await getDbAvailableProducts();
  } catch {
    return fallbackProducts;
  }
}

export async function getProductById(id: string): Promise<Product | undefined> {
  try {
    const product = await db.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        category: true,
      },
    });
    if (!product || product.status !== "available") return undefined;
    return dbProductToFrontend(product);
  } catch {
    return fallbackProducts.find((p) => p.id === id);
  }
}

export async function getProductBySlugFrontend(slug: string): Promise<Product | undefined> {
  try {
    const dbProduct = await getDbProductBySlug(slug);
    if (dbProduct) return dbProduct;
  } catch {}
  return fallbackProducts.find((p) => p.slug === slug);
}

export async function getProductsByCategoryFrontend(categorySlug: string): Promise<Product[]> {
  try {
    return await getDbProductsByCategory(categorySlug);
  } catch {
    return fallbackProducts.filter((p) => p.categorySlug === categorySlug);
  }
}

export async function getRelatedProductsFrontend(product: Product, limit = 4): Promise<Product[]> {
  try {
    return await getDbRelatedProducts(product.id, limit);
  } catch {
    return fallbackProducts.filter((p) => p.id !== product.id).slice(0, limit);
  }
}

export function getProductHref(product: Product) {
  return `/shop/${product.categorySlug}/${product.slug}`;
}

export function getDefaultSize(product: Product) {
  return product.sizes.includes("M") ? "M" : product.sizes[0];
}
