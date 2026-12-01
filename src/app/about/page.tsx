import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return <ComingSoon eyebrow="Our Story" title="About Us" />;
}
