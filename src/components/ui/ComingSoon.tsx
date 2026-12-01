import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ComingSoon({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <section className="bg-blush-100 py-28">
      <Container className="flex flex-col items-center text-center">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-3 font-serif text-4xl text-cocoa-900 sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-cocoa-600">This page is coming soon.</p>
        <ButtonLink href="/" className="mt-8">
          Back to Home
        </ButtonLink>
      </Container>
    </section>
  );
}
