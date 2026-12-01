import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ShopHero({ eyebrow = "Shop our collection" }: { eyebrow?: string }) {
  return (
    <section className="relative overflow-hidden bg-blush-200">
      <Image
        src="/images/shop-hero.jpg"
        alt="SORELLE model in a pink off-shoulder top"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blush-200/95 via-blush-200/60 to-transparent md:from-blush-200/40 md:via-transparent" />
      <Container className="relative flex min-h-[15rem] items-center py-10 sm:min-h-[18rem] lg:min-h-[21rem]">
        <div className="max-w-[17rem] sm:max-w-md lg:max-w-lg">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-3 font-serif text-4xl leading-[1.1] text-cocoa-900 sm:text-5xl">
            Fashion &amp; Beauty
            <br />
            for Every <em className="font-normal text-rose-brand">You</em>
          </h1>
          <p className="mt-4 text-xs leading-relaxed text-cocoa-700 sm:text-sm">
            Discover trendy outfits, statement pieces, and beauty essentials that make you look good,
            feel confident, and express your unique self.
          </p>
        </div>
        <p
          aria-hidden
          className="absolute right-8 top-1/2 hidden -translate-y-1/2 rotate-[-18deg] font-script text-3xl leading-tight text-cocoa-800 lg:block xl:right-12"
        >
          <span className="block">Style</span>
          <span className="block pl-4">Confidence</span>
          <span className="block pl-10">
            You <span className="text-rose-brand">♡</span>
          </span>
        </p>
      </Container>
    </section>
  );
}
