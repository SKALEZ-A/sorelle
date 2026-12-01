import type { CartItem, Product, PromoCode } from "@/types";

export type CartLine = CartItem & { product: Product };

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("/api/products", { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export async function getCartLines(items: CartItem[]): Promise<CartLine[]> {
  const products = await fetchProducts();
  const byId = new Map(products.map((p) => [p.id, p]));

  const lines: CartLine[] = [];
  for (const item of items) {
    const product = byId.get(item.productId);
    if (product) {
      lines.push({ ...item, product });
    }
  }
  return lines;
}

export function getCartTotals(lines: CartLine[], promo?: PromoCode | null) {
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);
  const subtotal = lines.reduce(
    (sum, l) => sum + (l.product.compareAtPrice ?? l.product.price) * l.quantity,
    0,
  );
  const saleTotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const promoDiscount = promo ? Math.round((saleTotal * promo.percentOff) / 100) : 0;
  const discount = subtotal - saleTotal + promoDiscount;
  return { itemCount, subtotal, saleTotal, discount, promoDiscount, total: subtotal - discount };
}
