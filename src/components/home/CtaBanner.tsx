import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-cocoa-800">
      <div aria-hidden className="bg-silk absolute inset-0 opacity-70" />
      <Container className="relative flex flex-col items-center gap-6 py-10 text-center md:flex-row md:justify-between md:text-left">
        <Reveal variant="fade-up">
          <div className="md:flex-1 md:text-center">
            <p className="font-serif text-sm tracking-[0.35em] text-blush-200">{siteConfig.name}</p>
            <p className="mt-1 font-script text-2xl text-blush-200 sm:text-3xl">
              {siteConfig.slogan} <span className="text-rose-brand">♡</span>
            </p>
          </div>
        </Reveal>
        <Reveal variant="fade-up" delay={150}>
          <ButtonLink href="/shop" variant="light">
            Shop Now
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
