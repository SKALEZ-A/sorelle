import { ProductCard, type ProductCardVariant } from "@/components/product/ProductCard";
import type { Product } from "@/types";

export function ProductGrid({ products, variant }: { products: Product[]; variant?: ProductCardVariant }) {
  if (products.length === 0) {
    return <p className="py-16 text-center text-sm text-cocoa-600">New products are coming soon.</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} variant={variant} />
      ))}
    </div>
  );
}
