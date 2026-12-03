import { Eye, Target } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  {
    Icon: Target,
    title: "Our Mission",
    body: "To make trendy, beautiful, and affordable fashion accessible to women while inspiring confidence and self-expression through personal style.",
  },
  {
    Icon: Eye,
    title: "Our Vision",
    body: "To grow SORELLE into a recognizable international fashion and beauty brand known for its style, quality, creativity, and strong identity.",
  },
];

export function MissionVision() {
  return (
    <section className="border-b border-blush-300/70 bg-blush-100">
      <Container className="grid gap-10 py-12 md:grid-cols-2 md:divide-x md:divide-blush-300">
        {items.map(({ Icon, title, body }, index) => (
          <Reveal
            key={title}
            variant="fade-up"
            delay={index * 120}
            className="flex gap-5 md:px-10 md:first:pl-0 lg:px-16"
          >
            <Icon className="size-10 shrink-0 text-rose-brand" strokeWidth={1.3} />
            <div>
              <h3 className="font-serif text-xl italic text-cocoa-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cocoa-700">{body}</p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
