import type { PromoCode } from "@/types";

// Placeholder codes for the UI. Validate promo codes on the server once checkout is built.
const promoCodes: PromoCode[] = [{ code: "SORELLE10", percentOff: 10 }];

export function findPromoCode(code: string) {
  const normalized = code.trim().toUpperCase();
  return promoCodes.find((p) => p.code === normalized);
}
