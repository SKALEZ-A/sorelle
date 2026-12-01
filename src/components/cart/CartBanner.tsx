import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function CartBanner({ className }: { className?: string }) {
  return (
    <section className={cn("relative overflow-hidden rounded-2xl bg-blush-300", className)}>
      <div className="absolute inset-y-0 right-0 w-[58%] sm:w-1/2">
        <Image
          src="/images/cart-banner.jpg"
          alt="SORELLE models in pink and brown tops"
          fill
          sizes="(min-width: 640px) 50vw, 60vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blush-300 via-blush-300/0 via-30% to-transparent" />
      </div>
      <div className="relative flex min-h-[11rem] max-w-[60%] flex-col justify-center gap-3 p-5 sm:min-h-[14rem] sm:p-10">
        <h2 className="whitespace-nowrap font-script text-[1.35rem] leading-tight text-rose-brand sm:text-5xl">
          Fashion &amp; Beauty
          <br />
          for Every You
        </h2>
        <p className="text-[0.7rem] text-cocoa-800 sm:text-sm">Look good. Feel confident. Be you.</p>
        <ButtonLink href="/shop" className="mt-1 self-start whitespace-nowrap px-4 py-2 text-[0.7rem] sm:px-6 sm:py-3 sm:text-sm">
          Continue Shopping
        </ButtonLink>
      </div>
    </section>
  );
}
