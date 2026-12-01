"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { useCart } from "@/context/CartContext";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-blush-300/60 bg-blush-100/95 backdrop-blur">
      <Container className="flex h-[4.5rem] items-center justify-between sm:h-20">
        <Logo />

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
          {mainNav.map((link) =>
            link.children ? (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className={cn(
                    "relative flex items-center gap-1 py-7 text-sm transition-colors hover:text-rose-brand",
                    isActive(link.href) &&
                      "font-medium after:absolute after:inset-x-0 after:bottom-5 after:h-0.5 after:rounded-full after:bg-rose-brand",
                  )}
                >
                  {link.label}
                  <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible absolute left-1/2 top-full w-52 -translate-x-1/2 rounded-xl border border-blush-300 bg-white p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-blush-100 hover:text-rose-brand"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-7 text-sm transition-colors hover:text-rose-brand",
                  isActive(link.href) &&
                    "font-medium after:absolute after:inset-x-0 after:bottom-5 after:h-0.5 after:rounded-full after:bg-rose-brand",
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          <button type="button" aria-label="Search" className="hover:text-rose-brand">
            <Search className="size-5" />
          </button>
          <Link href="/account" aria-label="Account" className="hover:text-rose-brand">
            <User className="size-5" />
          </Link>
          <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative hover:text-rose-brand">
            <ShoppingBag className="size-5" />
            <span className="absolute -right-2 -top-1.5 flex size-4 items-center justify-center rounded-full bg-cocoa-900 text-[0.6rem] font-medium text-white">
              {count}
            </span>
          </Link>
          <button
            type="button"
            className="p-0.5 md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <nav className="border-t border-blush-300 bg-blush-100 md:hidden" aria-label="Mobile">
          <Container className="flex flex-col py-3">
            {mainNav.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className={cn("block py-2.5 text-sm", isActive(link.href) && "font-medium text-rose-brand")}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="mb-2 ml-4 flex flex-col border-l border-blush-300 pl-4">
                    {link.children.slice(1).map((child) => (
                      <Link key={child.href} href={child.href} className="py-1.5 text-sm text-cocoa-600">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
