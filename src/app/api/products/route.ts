import { NextResponse } from 'next/server';
import { fallbackProducts } from '@/lib/products';
import { getAvailableProducts } from '@/lib/db/products-prisma';

export const runtime = 'nodejs';

export async function GET() {
  try {
    // Fetch products from the database (admin-added products)
    const dbProducts = await getAvailableProducts();

    // Merge DB products with fallback products (DB products first, then fallbacks)
    // This way newly added admin products appear alongside existing dummy products
    const allProducts = [...dbProducts, ...fallbackProducts];

    return NextResponse.json(allProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    // Fallback to fallback products if DB is unavailable
    return NextResponse.json(fallbackProducts);
  }
}
