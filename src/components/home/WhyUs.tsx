import { Heart, Leaf, Sparkles, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  { Icon: Heart, title: "Confidence in Every Piece", body: "Feel beautiful, stylish and comfortable." },
  { Icon: Sparkles, title: "Trendy & Timeless", body: "Modern styles with a touch of elegance." },
  { Icon: Users, title: "For Every Occasion", body: "Casual outings, brunch dates, vacations & special moments." },
  { Icon: Leaf, title: "Fashion + Beauty", body: "Chic clothing and cluster lashes for beauty lovers." },
];

export function WhyUs() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:items-center">
        <Reveal variant="fade-up">
          <div>
            <Eyebrow>Why Sorelle?</Eyebrow>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-cocoa-900 sm:text-4xl">
              More Than Just
              <br />A Brand
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cocoa-700">
              We are built on family, passion, ambition and the shared dreams of two cousins living in
              different parts of the world.
            </p>
            <span className="mt-6 block h-0.5 w-12 rounded-full bg-rose-brand" />
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 gap-y-10 sm:grid-cols-4 sm:divide-x sm:divide-blush-300 lg:border-l lg:border-blush-300">
          {reasons.map(({ Icon, title, body }, index) => (
            <li
              key={title}
              className={`flex flex-col items-center px-4 text-center reveal fade-up`}
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <Icon className={`size-7 text-rose-brand stroke-1 icon-bounce`} strokeWidth={1.3} />
              <h3 className="mt-4 text-sm font-medium text-cocoa-900">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-cocoa-600">{body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
