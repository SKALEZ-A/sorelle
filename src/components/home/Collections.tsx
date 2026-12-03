import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { collections } from "@/lib/site";

export function Collections() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal variant="fade-up">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Eyebrow>Shop our collections</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl text-cocoa-900 sm:text-4xl">
                Style Your Story
              </h2>
            </div>
            <Link
              href="/shop"
              className="group flex shrink-0 items-center gap-2 text-sm text-cocoa-700 hover:text-rose-brand"
            >
              View All
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {collections.map((category, index) => (
            <Link
              key={category.href}
              href={category.href}
              className={`group relative aspect-[6/5] overflow-hidden rounded-xl bg-blush-300 sm:rounded-2xl reveal fade-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-950/80 via-cocoa-950/25 via-45% to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <h3 className="font-serif text-lg sm:text-xl">{category.name}</h3>
                <span className="mt-1 flex items-center gap-2 text-xs sm:text-sm">
                  Shop Now
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
