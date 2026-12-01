import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <ComingSoon eyebrow="Get in Touch" title="Contact" />;
}
