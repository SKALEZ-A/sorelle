import { Gem, Headset, Heart, ShieldCheck, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const features = [
  { Icon: Truck, title: "Fast & Reliable", subtitle: "Shipping" },
  { Icon: ShieldCheck, title: "Secure", subtitle: "Payments" },
  { Icon: Heart, title: "Trendy & Quality", subtitle: "Products" },
  { Icon: Headset, title: "Dedicated", subtitle: "Customer Support" },
  { Icon: Gem, title: "Fashion & Beauty", subtitle: "For Every Woman" },
];

export function FeaturesBar() {
  return (
    <section className="border-y border-blush-300/70 bg-blush-100">
      <Container>
        <Reveal variant="fade-up">
          <ul className="grid grid-cols-2 gap-y-6 py-8 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-blush-300">
            {features.map(({ Icon, title, subtitle }, index) => (
              <li
                key={title}
                className={`reveal fade-up flex flex-col items-center gap-2 text-center last:col-span-2 sm:last:col-span-1`}
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <Icon className={`size-6 text-cocoa-800 stroke-1 icon-bounce`} strokeWidth={1.4} />
                <p className="text-xs leading-snug text-cocoa-800 sm:text-sm">
                  {title}
                  <br />
                  {subtitle}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
