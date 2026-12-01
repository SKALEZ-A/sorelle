import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  TikTokIcon,
} from "@/components/icons/SocialIcons";
import { footerNav, siteConfig } from "@/lib/site";

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "TikTok", href: siteConfig.social.tiktok, Icon: TikTokIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "Pinterest", href: siteConfig.social.pinterest, Icon: PinterestIcon },
];

export function Footer() {
  return (
    <footer className="bg-cocoa-950 text-blush-200">
      <Container className="flex flex-col items-center gap-6 py-8 md:flex-row md:justify-between">
        <Logo tone="light" />
        <nav className="flex flex-wrap justify-center gap-8 text-sm" aria-label="Footer">
          {footerNav.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} aria-label={label} className="hover:text-white">
              <Icon className="size-4" />
            </a>
          ))}
        </div>
        <p className="text-xs text-blush-300/80">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
