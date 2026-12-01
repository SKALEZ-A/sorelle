import { siteConfig } from "@/lib/site";

export function SloganStrip() {
  return (
    <section className="relative overflow-hidden border-b border-cocoa-700/60 bg-cocoa-800">
      <div aria-hidden className="bg-silk absolute inset-0 opacity-70" />
      <p className="relative py-6 text-center font-script text-2xl text-blush-200 sm:text-3xl">
        {siteConfig.slogan} <span className="text-blush-300">♡</span>
      </p>
    </section>
  );
}
