"use client";

import { FilterSection } from "@/components/shop/FilterSection";
import { PriceRangeSlider } from "@/components/shop/PriceRangeSlider";
import { SortSelect } from "@/components/shop/SortSelect";
import { PRICE_MAX, PRICE_STEP, shopColors, shopSizes, type ShopFilters } from "@/lib/shop";
import { categories } from "@/lib/site";
import { cn } from "@/lib/utils";

const categoryOptions = [
  { slug: null, label: "All Products" },
  ...categories.map((c) => ({ slug: c.slug, label: c.name })),
];

const toggle = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

export function FilterSidebar({
  filters,
  onChange,
  onClear,
}: {
  filters: ShopFilters;
  onChange: (filters: ShopFilters) => void;
  onClear: () => void;
}) {
  const set = <K extends keyof ShopFilters>(key: K, value: ShopFilters[K]) =>
    onChange({ ...filters, [key]: value });

  return (
    <div>
      <div className="flex items-center justify-between pb-5">
        <h2 className="font-serif text-xl text-cocoa-900">Filter</h2>
        <button type="button" onClick={onClear} className="text-xs text-cocoa-700 hover:text-rose-brand">
          Clear All
        </button>
      </div>

      <FilterSection title="Category">
        <ul className="space-y-2.5" role="radiogroup" aria-label="Category">
          {categoryOptions.map((opt) => {
            const checked = filters.category === opt.slug;
            return (
              <li key={opt.slug ?? "all"}>
                <label className="flex cursor-pointer items-center gap-3 text-sm text-cocoa-800 hover:text-rose-brand">
                  <input
                    type="radio"
                    name="category"
                    checked={checked}
                    onChange={() => set("category", opt.slug)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "flex size-4 items-center justify-center rounded-full border peer-focus-visible:ring-2 peer-focus-visible:ring-rose-brand/40",
                      checked ? "border-rose-brand" : "border-cocoa-600/35",
                    )}
                  >
                    <span
                      className={cn("size-2 rounded-full bg-rose-brand transition-transform", !checked && "scale-0")}
                    />
                  </span>
                  {opt.label}
                </label>
              </li>
            );
          })}
        </ul>
      </FilterSection>

      <FilterSection title="Price Range">
        <PriceRangeSlider
          value={filters.price}
          onChange={(price) => set("price", price)}
          max={PRICE_MAX}
          step={PRICE_STEP}
        />
      </FilterSection>

      <FilterSection title="Size">
        <div className="grid grid-cols-3 gap-2.5">
          {shopSizes.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => set("sizes", toggle(filters.sizes, size))}
                className={cn(
                  "h-9 rounded-lg border text-xs transition-colors",
                  active
                    ? "border-rose-brand bg-rose-brand/10 font-medium text-rose-deep"
                    : "border-blush-300 bg-white/60 text-cocoa-800 hover:border-rose-brand",
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Color">
        <div className="flex flex-wrap gap-3">
          {shopColors.map((color) => {
            const active = filters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={color.name}
                aria-pressed={active}
                onClick={() => set("colors", toggle(filters.colors, color.name))}
                style={{ backgroundColor: color.hex }}
                className={cn(
                  "size-7 rounded-full border border-cocoa-900/15 transition",
                  active && "ring-2 ring-rose-brand ring-offset-2 ring-offset-blush-50",
                )}
              />
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Sort By">
        <SortSelect value={filters.sort} onChange={(sort) => set("sort", sort)} />
      </FilterSection>
    </div>
  );
}
