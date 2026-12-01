"use client";

import { formatPrice } from "@/lib/utils";

export function PriceRangeSlider({
  value,
  onChange,
  max,
  step,
}: {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  max: number;
  step: number;
}) {
  const [low, high] = value;
  const pct = (n: number) => (n / max) * 100;
  return (
    <div>
      <div className="relative h-5">
        <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-blush-300" />
        <div
          className="absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-rose-brand"
          style={{ left: `${pct(low)}%`, right: `${100 - pct(high)}%` }}
        />
        <input
          type="range"
          aria-label="Minimum price"
          min={0}
          max={max}
          step={step}
          value={low}
          onChange={(e) => onChange([Math.min(Number(e.target.value), high - step), high])}
          className="range-thumb"
        />
        <input
          type="range"
          aria-label="Maximum price"
          min={0}
          max={max}
          step={step}
          value={high}
          onChange={(e) => onChange([low, Math.max(Number(e.target.value), low + step)])}
          className="range-thumb"
        />
      </div>
      <p className="mt-3 text-sm text-cocoa-800">
        {formatPrice(low)} – {formatPrice(high)}
        {high >= max && "+"}
      </p>
    </div>
  );
}
