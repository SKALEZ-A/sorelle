"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { WishlistButton } from "@/components/product/WishlistButton";
import { cn } from "@/lib/utils";

const VISIBLE_THUMBS = 5;

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[5rem_minmax(0,1fr)] lg:gap-5">
      <div className="relative order-2 min-w-0 md:order-1">
        <ul className="flex gap-3 overflow-x-auto md:max-h-[calc(5*6.4rem+4*0.75rem)] md:flex-col md:overflow-y-auto md:overflow-x-hidden [scrollbar-width:none]">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View image ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative block aspect-[4/5] w-16 overflow-hidden rounded-lg border-2 transition md:w-20",
                  i === index ? "border-rose-brand/70" : "border-transparent opacity-80 hover:opacity-100",
                )}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
        {count > VISIBLE_THUMBS && (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute bottom-1 left-1/2 hidden -translate-x-1/2 text-white drop-shadow md:block"
          >
            <ChevronDown className="size-4" />
          </button>
        )}
      </div>

      <div className="relative order-1 aspect-[3/4] overflow-hidden rounded-xl bg-blush-300 md:order-2">
        <Image
          src={images[index]}
          alt={`${name} — image ${index + 1} of ${count}`}
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
        <WishlistButton className="absolute right-3 top-3" />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-cocoa-800 backdrop-blur transition hover:bg-white"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-cocoa-800 backdrop-blur transition hover:bg-white"
            >
              <ChevronRight className="size-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
