import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-blush-200">
      <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
        <Image
          src="/images/hero.jpg"
          alt="Two SORELLE models in brown and pink off-shoulder tops"
          fill
          priority
          sizes="(min-width: 768px) 62vw, 100vw"
          className="object-cover object-[60%_20%] hero-float"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blush-200 via-blush-200/40 to-transparent md:via-blush-200/0 md:via-25%" />
        <div className="absolute inset-0 bg-blush-200/70 md:hidden" />
      </div>

      <div className="relative mx-auto flex min-h-[30rem] max-w-7xl items-center px-5 py-16 sm:px-8 md:min-h-[34rem] lg:min-h-[38rem]">
        <Reveal variant="fade-up" delay={50} className="max-w-md lg:max-w-lg">
          <Eyebrow>Welcome to Sorelle</Eyebrow>
          <h1 className="mt-5 font-serif text-5xl leading-[1.1] text-cocoa-900 lg:text-6xl">
            Fashion &amp; Beauty
            <br />
            for Every <em className="font-normal text-rose-brand">You</em>
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-cocoa-700 sm:text-base">
            SORELLE is more than a brand — it&apos;s a sisterhood. We bring you trendy fashion, chic
            designs and beauty essentials that help you look good, feel confident, and express your
            unique self.
          </p>
          <ButtonLink href="/shop" className="mt-8">
            Shop Now
          </ButtonLink>
        </Reveal>

        <Reveal variant="fade-up" delay={250} className="absolute right-8 top-14 hidden max-w-[11rem] rotate-[-8deg] text-right font-script text-3xl leading-snug text-cocoa-800 lg:block xl:right-16">
          {siteConfig.slogan.split(". ").map((line) => (
            <span key={line} className="block">
              {line.replace(/\.$/, "")}.
            </span>
          ))}
          <span className="text-rose-brand">♡</span>
        </Reveal>
      </div>
    </section>
  );
}
