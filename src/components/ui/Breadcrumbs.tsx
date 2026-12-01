import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Fragment } from "react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-cocoa-600">
      <ol className="flex flex-wrap items-center gap-2.5">
        {items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 && <ChevronRight className="size-3" aria-hidden />}
            <li>
              {item.href ? (
                <Link href={item.href} className="hover:text-rose-brand">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-cocoa-900">
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
