import { Fragment } from "react";
import { Globe, Sparkles, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export function AnnouncementBar() {
  const { left, center, right } = siteConfig.announcement;
  return (
    <div className="bg-cocoa-900 text-[0.65rem] text-blush-100 sm:text-xs">
      <Container className="flex h-9 items-center justify-center lg:justify-between">
        <span className="hidden items-center gap-2 lg:flex">
          <Truck className="size-4" strokeWidth={1.5} />
          {left}
        </span>
        <span className="flex items-center gap-2">
          <Sparkles className="size-3.5 text-amber-300" strokeWidth={1.5} />
          {center.map((item, i) => (
            <Fragment key={item}>
              {i > 0 && <span aria-hidden>✦</span>}
              <span>{item}</span>
            </Fragment>
          ))}
        </span>
        <span className="hidden items-center gap-2 lg:flex">
          <Globe className="size-4" strokeWidth={1.5} />
          {right}
        </span>
      </Container>
    </div>
  );
}
