import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Logo } from "@/components/layout/Logo";
import { Reveal } from "@/components/ui/Reveal";

export function OurStory() {
  return (
    <section className="grid bg-blush-200 md:grid-cols-[3fr_5fr]">
      <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[26rem]">
        <Reveal variant="fade-up" delay={100}>
          <Image
            src="/images/story.jpg"
            alt="Two cousins looking out at the sea at sunset"
            fill
            sizes="(min-width: 768px) 38vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <p className="absolute left-5 top-6 rotate-[-10deg] font-script text-2xl leading-tight text-cocoa-900 sm:text-3xl">
          Different
          <br />
          Locations
          <br />
          Same Dream <span className="text-rose-brand">♡</span>
        </p>
      </div>

      <div className="flex flex-col items-center gap-10 px-5 py-14 sm:px-10 lg:flex-row lg:px-14">
        <Reveal variant="slide-right" delay={150} className="max-w-md">
          <Eyebrow>Our Story</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-cocoa-900 sm:text-4xl">
            Sisters in Spirit,
            <br />
            Cousins in Life
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-cocoa-700">
            <p>
              SORELLE was founded by two cousins, Laura and Stephanie, who share a passion for
              fashion, beauty, and entrepreneurship.
            </p>
            <p>
              With Laura in the United States and Stephanie in Nigeria, we come together with one
              goal: to build a brand that reflects confidence, elegance, and individuality.
            </p>
          </div>
          <ButtonLink href="/about" className="mt-7">
            Learn More
          </ButtonLink>
        </Reveal>
        <Reveal variant="fade-up" delay={250} className="lg:ml-auto">
          <Logo layout="stacked" size="lg" />
        </Reveal>
      </div>
    </section>
  );
}
