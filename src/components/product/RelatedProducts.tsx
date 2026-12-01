import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Product } from "@/types";

export function RelatedProducts({ products, viewAllHref }: { products: Product[]; viewAllHref: string }) {
  if (products.length === 0) return null;
  return (
    <section className="mt-14">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="font-serif text-2xl text-cocoa-900 sm:text-3xl">You May Also Like</h2>
        <Link href={viewAllHref} className="group flex items-center gap-1.5 text-xs text-rose-brand">
          View All
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <ProductGrid products={products} variant="compact" />
    </section>
  );
}
