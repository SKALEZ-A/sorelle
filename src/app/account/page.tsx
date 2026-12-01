import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Account" };

export default function AccountPage() {
  return <ComingSoon eyebrow="My Account" title="Account" />;
}
