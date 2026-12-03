import type { Metadata } from "next";
import Image from "next/image";
import { Heart, Sparkles, Users, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn the story behind SORELLE — a fashion and beauty brand built by two cousins, one vision, and endless possibilities.",
};

const founders = [
  {
    name: "Laura",
    location: "United States",
    role: "Co-founder",
    bio: "Laura brings her eye for trend-driven fashion and a love of elegant, wearable pieces. She curates every collection with the modern woman in mind — confident, stylish, and effortlessly chic.",
    image: "/images/hero.jpg",
  },
  {
    name: "Stephanie",
    location: "Nigeria",
    role: "Co-founder",
    bio: "Stephanie oversees beauty and operations, bringing cluster lashes, skincare, and makeup essentials to the SORELLE family. She ensures every order is handled with care and quality.",
    image: "/images/story.jpg",
  },
];

const values = [
  {
    Icon: Heart,
    title: "Confidence in Every Piece",
    body: "We design clothes and beauty essentials that help you look good, feel confident, and express your unique self.",
  },
  {
    Icon: Sparkles,
    title: "Trendy & Timeless",
    body: "Modern styles with a touch of elegance — pieces that work for casual outings, brunch dates, vacations, and special moments.",
  },
  {
    Icon: Users,
    title: "For Every Woman",
    body: "SORELLE is built on family, passion, and the shared dreams of two cousins living in different parts of the world.",
  },
  {
    Icon: ShieldCheck,
    title: "Quality You Can Trust",
    body: "Every product is carefully selected and checked so you receive only the best, from fabric to finish.",
  },
];

const stats = [
  { value: "2", label: "Cousins, one vision" },
  { value: "2", label: "Countries, one brand" },
  { value: "500+", label: "Products curated" },
  { value: "7", label: "Days hassle-free returns" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-cocoa-900">
        <Image
          src="/images/shop-hero.jpg"
          alt="SORELLE fashion and beauty lifestyle"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-cocoa-950/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa-950/20 via-cocoa-950/50 to-cocoa-950/90" />
        <Container className="relative flex min-h-[30rem] flex-col items-center justify-center px-5 py-24 text-center">
          <Reveal variant="fade-up">
            <Eyebrow>About Us</Eyebrow>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-6xl">
              Our Story
            </h1>
            <p className="mt-6 text-sm text-blush-200 max-w-2xl mx-auto leading-relaxed">
              {siteConfig.slogan} Discover the sisterhood behind SORELLE.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Intro Section */}
      <section className="py-20 sm:py-28 bg-blush-50">
        <Container>
          <Reveal variant="fade-up" className="text-center max-w-3xl mx-auto">
            <p className="text-rose-brand font-medium uppercase tracking-[0.25em] text-sm">
              Our Beginnings
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-cocoa-900 sm:text-4xl">
              More than a brand — a sisterhood
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-cocoa-700">
              SORELLE was born from a shared love of fashion, beauty, and entrepreneurship between two
              cousins living miles apart. From late-night calls to shared mood boards, every piece we
              create carries a piece of our story — and yours.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Story Section (split layout) */}
      <section className="grid bg-blush-200 md:grid-cols-[1fr_1fr]">
        <div className="relative aspect-[4/3] md:aspect-auto md:h-[40rem]">
          <Reveal variant="fade-up">
            <Image
              src="/images/story.jpg"
              alt="SORELLE founders and inspiration"
              fill
              className="object-cover object-center"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </Reveal>
          <p className="absolute left-6 bottom-6 rotate-[-4deg] font-script text-2xl leading-tight text-cocoa-900 sm:text-3xl">
            Different Locations<br />
            Same Dream <span className="text-rose-brand">♡</span>
          </p>
        </div>

        <div className="flex flex-col justify-center px-6 py-20 sm:px-12 lg:py-28">
          <Reveal variant="slide-right" delay={150} className="max-w-xl">
            <Eyebrow>How it started</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-cocoa-900 sm:text-4xl">
              Sisters in Spirit,<br />
              Cousins in Life
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-cocoa-700">
              Laura (United States) and Stephanie (Nigeria) share a passion for fashion, beauty, and
              building something of their own. SORELLE is what happens when distance meets
              determination — a brand that blends international style with local heart.
            </p>
            <ButtonLink href="/shop" className="mt-8">
              Shop Collections
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 sm:py-28 bg-cocoa-800">
        <Container>
          <Reveal variant="fade-up" className="text-center mb-16">
            <Eyebrow>Meet the Founders</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl">
              The Faces Behind SORELLE
            </h2>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {founders.map((founder, index) => (
              <Reveal
                key={founder.name}
                variant="fade-up"
                delay={index * 150}
                className="relative group rounded-2xl overflow-hidden border border-cocoa-700 bg-cocoa-900/50"
              >
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-800/90 via-cocoa-800/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-blush-200 text-xs uppercase tracking-wider font-semibold">
                      {founder.role}
                    </span>
                    <h3 className="font-serif text-2xl text-white sm:text-3xl">{founder.name}</h3>
                    <span className="text-rose-brand text-sm">{founder.location}</span>
                  </div>
                  <p className="mt-5 text-sm text-blush-200/90 leading-relaxed line-clamp-4">
                    {founder.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Mission & Values Section */}
      <section className="py-20 sm:py-28 bg-blush-50">
        <Container>
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <Reveal variant="slide-left" delay={100}>
                <Eyebrow>Our Mission</Eyebrow>
                <h2 className="mt-4 font-serif text-3xl leading-tight text-cocoa-900 sm:text-4xl">
                  Accessible Beauty &amp; Style
                </h2>
                <p className="mt-6 text-sm leading-relaxed text-cocoa-700">
                  To make trendy, beautiful, and affordable fashion accessible to women while inspiring
                  confidence and self-expression through personal style.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-y-8 sm:grid-cols-2 sm:gap-6">
              {values.map((item, index) => (
                <Reveal
                  key={item.title}
                  variant="fade-up"
                  delay={index * 120}
                  className="flex gap-4 items-start p-4 rounded-xl bg-white border border-blush-200 hover:border-rose-brand transition-colors"
                >
                  <item.Icon className="size-6 shrink-0 text-rose-brand" strokeWidth={1.4} />
                  <div>
                    <h3 className="font-medium text-cocoa-900 sm:text-base">{item.title}</h3>
                    <p className="mt-1 text-xs text-cocoa-600 leading-relaxed">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="border-y border-blush-300/70 bg-white">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
            {stats.map((stat, index) => (
              <Reveal key={stat.value} variant="fade-up" delay={index * 100}>
                <div className="flex flex-col items-center gap-2">
                  <span className="font-serif text-3xl font-bold text-cocoa-900 sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="text-sm text-cocoa-600 uppercase tracking-[0.15em]">
                    {stat.label}
                  </span>
                </div>
                {index < stats.length - 1 && (
                  <div className="absolute -top-1/2 left-1/2 w-px h-8 bg-blush-200 -translate-y-1/2" />
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 relative overflow-hidden bg-cocoa-900">
        <div aria-hidden className="bg-silk absolute inset-0 opacity-60" />
        <Container className="relative flex flex-col items-center justify-center gap-8 py-20 text-center md:px-16">
          <Reveal variant="fade-up">
            <Eyebrow>Join the Sisterhood</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl">
              Ready to elevate your style?
            </h2>
            <p className="mt-4 text-sm text-blush-200 max-w-xl mx-auto">
              Explore our curated collections of fashion, beauty, and accessories made for every woman.
            </p>
          </Reveal>
          <Reveal variant="fade-up" delay={150}>
            <ButtonLink href="/shop" variant="light">
              Shop Now
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      {/* Footer Logo */}
      <section className="py-12 bg-blush-50">
        <Container className="text-center">
          <Reveal variant="fade-in" delay={300}>
            <Logo layout="stacked" size="lg" tone="dark" className="mx-auto" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
