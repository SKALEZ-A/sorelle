import { prisma as db } from '@/lib/db';
import { palette } from '@/lib/site';
import type { Product } from '@/types';

const { Brown, Pink, Nude, Black, White, Blush } = palette;
const clothingSizes = ["XS", "S", "M", "L", "XL"];

// Convert database product to frontend Product type
function dbProductToFrontend(dbProduct: any): Product {
  return {
    id: dbProduct.id,
    slug: dbProduct.slug,
    name: dbProduct.name,
    categorySlug: dbProduct.category?.slug || 'uncategorized',
    price: dbProduct.price,
    inStock: dbProduct.quantity > 0 && dbProduct.status === 'available',
    description: dbProduct.description || '',
    colors: [Pink, Brown, Black], // Default colours - DB schema does not store colours yet
    sizes: clothingSizes, // Default sizes - DB schema does not store sizes yet
    images: dbProduct.images
      ?.sort((a: any, b: any) => a.sortOrder - b.sortOrder)
      .map((img: any) => img.imageUrl) || [],
    details: [], // To be added to database schema
    rating: 0, // To be added to database schema
    reviewCount: 0, // To be added to database schema
  }
}

export async function getAvailableProducts() {
  const products = await db.product.findMany({
    where: {
      status: 'available',
    },
    include: {
      images: {
        orderBy: { sortOrder: 'asc' },
      },
      category: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return products.map(dbProductToFrontend)
}

export async function getProductBySlug(slug: string) {
  const product = await db.product.findFirst({
    where: { slug },
    include: {
      images: {
        orderBy: { sortOrder: 'asc' },
      },
      category: true,
    },
  })

  if (!product || product.status !== 'available') {
    return null
  }

  return dbProductToFrontend(product)
}

export async function getProductsByCategory(categorySlug: string) {
  const products = await db.product.findMany({
    where: {
      status: 'available',
      category: {
        slug: categorySlug,
      },
    },
    include: {
      images: {
        orderBy: { sortOrder: 'asc' },
      },
      category: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  return products.map(dbProductToFrontend)
}

export async function getCategories() {
  return db.category.findMany({
    orderBy: {
      name: 'asc',
    },
  })
}

export async function getRelatedProducts(productId: string, limit = 4) {
  const product = await db.product.findUnique({
    where: { id: productId },
    select: { categoryId: true },
  })

  if (!product) return []

  const products = await db.product.findMany({
    where: {
      status: 'available',
      id: { not: productId },
      categoryId: product.categoryId,
    },
    include: {
      images: {
        orderBy: { sortOrder: 'asc' },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: limit,
  })

  return products.map(dbProductToFrontend)
}

// Admin functions
export async function getAllProducts(storeId: string) {
  return db.product.findMany({
    where: { storeId },
    include: {
      images: {
        orderBy: { sortOrder: 'asc' },
      },
      category: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function createProduct(
  storeId: string,
  productData: {
    name: string
    slug: string
    description: string | null
    price: number
    quantity: number
    categoryId: string | null
  }
) {
  return db.product.create({
    data: {
      storeId,
      ...productData,
      status: 'available',
    },
  })
}

export async function updateProduct(
  productId: string,
  storeId: string,
  updates: Partial<{
    name: string
    slug: string
    description: string | null
    price: number
    quantity: number
    status: 'available' | 'reserved' | 'sold' | 'archived'
    categoryId: string | null
  }>
) {
  return db.product.update({
    where: {
      id: productId,
      storeId,
    },
    data: updates,
  })
}

export async function deleteProduct(productId: string, storeId: string) {
  return db.product.delete({
    where: {
      id: productId,
      storeId,
    },
  })
}

export async function addProductImage(
  productId: string,
  imageUrl: string,
  storageKey: string,
  sortOrder: number
) {
  return db.productImage.create({
    data: {
      productId,
      imageUrl,
      storageKey,
      sortOrder,
    },
  })
}

export async function deleteProductImage(imageId: string) {
  return db.productImage.delete({
    where: { id: imageId },
  })
}

