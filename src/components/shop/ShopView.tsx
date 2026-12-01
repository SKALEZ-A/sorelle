"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { ProductCard, type ProductCardLayout } from "@/components/product/ProductCard";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { LashesPromo } from "@/components/shop/LashesPromo";
import { Pagination } from "@/components/shop/Pagination";
import { SortSelect } from "@/components/shop/SortSelect";
import { Container } from "@/components/ui/Container";
import {
  PAGE_SIZE,
  PRICE_MAX,
  defaultFilters,
  filterProducts,
  sortProducts,
  type ShopFilters,
} from "@/lib/shop";
import { cn } from "@/lib/utils";

export function ShopView({ initialCategory = null }: { initialCategory?: string | null }) {
  const [filters, setFilters] = useState<ShopFilters>(() => defaultFilters(initialCategory));
  const [page, setPage] = useState(1);
  const [layout, setLayout] = useState<ProductCardLayout>("grid");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  const results = useMemo(() => {
    if (!Array.isArray(products)) return [];
    return sortProducts(filterProducts(products, filters), filters.sort);
  }, [products, filters]);
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const visible = results.slice(start, start + PAGE_SIZE);
  const activeCount =
    filters.sizes.length +
    filters.colors.length +
    (filters.category ? 1 : 0) +
    (filters.price[0] > 0 || filters.price[1] < PRICE_MAX ? 1 : 0);

  const update = (next: ShopFilters) => {
    if (next.category !== filters.category) {
      window.history.replaceState(null, "", next.category ? `/shop/${next.category}` : "/shop");
    }
    setFilters(next);
    setPage(1);
  };
  const clear = () => update(defaultFilters());
  const goTo = (n: number) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const viewButton = (value: ProductCardLayout, label: string, Icon: typeof List) => (
    <button
      type="button"
      aria-label={label}
      aria-pressed={layout === value}
      onClick={() => setLayout(value)}
      className={cn(
        "flex size-9 items-center justify-center rounded-lg border transition-colors",
        layout === value
          ? "border-rose-brand text-rose-brand"
          : "border-blush-300 text-cocoa-700 hover:border-rose-brand",
      )}
    >
      <Icon className="size-4" strokeWidth={1.6} />
    </button>
  );

  return (
    <Container className="py-10 sm:py-12">
      <div className="flex gap-8 xl:gap-10">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="rounded-xl border border-blush-300/80 bg-white/40 p-4">
            <FilterSidebar filters={filters} onChange={update} onClear={clear} />
            <LashesPromo className="mt-2" />
          </div>
        </aside>

        <div ref={topRef} className="min-w-0 flex-1 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-cocoa-700 sm:text-sm" aria-live="polite">
              {results.length
                ? `Showing ${start + 1}–${start + visible.length} of ${results.length} products`
                : "No products found"}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex h-10 items-center gap-2 rounded-lg border border-blush-300 px-3 text-xs text-cocoa-800 lg:hidden"
              >
                <SlidersHorizontal className="size-4" strokeWidth={1.6} />
                Filter
                {activeCount > 0 && (
                  <span className="flex size-4 items-center justify-center rounded-full bg-rose-brand text-[0.6rem] text-white">
                    {activeCount}
                  </span>
                )}
              </button>
              <div className="hidden gap-2 sm:flex">
                {viewButton("grid", "Grid view", LayoutGrid)}
                {viewButton("list", "List view", List)}
              </div>
              <SortSelect
                prefix="Sort By: "
                value={filters.sort}
                onChange={(sort) => update({ ...filters, sort })}
                className="w-44 sm:w-52"
              />
            </div>
          </div>

          {loading ? (
            <div className="mt-5 text-center text-sm text-cocoa-700">Loading products...</div>
          ) : visible.length > 0 ? (
            <div
              className={cn(
                "mt-5",
                layout === "list"
                  ? "grid gap-4"
                  : "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4",
              )}
            >
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} layout={layout} />
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-blush-400 py-16 text-center">
              <p className="text-sm text-cocoa-700">No products match your filters.</p>
              <button
                type="button"
                onClick={clear}
                className="mt-4 rounded-full bg-cocoa-900 px-5 py-2.5 text-xs font-medium text-white hover:bg-cocoa-950"
              >
                Clear filters
              </button>
            </div>
          )}

          <Pagination page={current} pageCount={pageCount} onChange={goTo} />
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-cocoa-950/40"
          />
          <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-blush-50 shadow-xl">
            <div className="flex justify-end px-3 pt-3">
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setDrawerOpen(false)}
                className="p-2 text-cocoa-700"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 pb-5">
              <FilterSidebar filters={filters} onChange={update} onClear={clear} />
            </div>
            <div className="border-t border-blush-300 p-4">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="h-11 w-full rounded-lg bg-cocoa-900 text-sm font-medium text-white"
              >
                Show {results.length} products
              </button>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}
