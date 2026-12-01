import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function LashesPromo({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-gradient-to-b from-[#f6d9dc] to-blush-200", className)}>
      <div className="relative aspect-[176/81]">
        <Image src="/images/lashes-promo.jpg" alt="SORELLE cluster lashes" fill sizes="240px" className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#f6d9dc] to-transparent" />
      </div>
      <div className="px-4 pb-5 pt-1">
        <h3 className="font-serif text-2xl leading-tight text-cocoa-900">
          Lashes
          <br />
          for Every Look
        </h3>
        <p className="mt-3 text-xs leading-relaxed text-cocoa-700">
          Premium cluster lashes for beauty lovers &amp; professionals.
        </p>
        <ButtonLink href="/shop/lashes" className="mt-5 px-5 py-2.5 text-xs">
          Shop Lashes
        </ButtonLink>
      </div>
    </div>
  );
}
