import type { PlanId } from "./pricing";

export type Window = { startsAt?: string; endsAt?: string };

export type Promotion = Window & {
  enabled: boolean;
  planId: PlanId;
  label: string;
  headline: string;
  description: string;
  bonuses?: string[];
  images?: { src: string; alt: string }[];
};

export const announcement = {
  enabled: true,
  message: "Get PaperBloom and BloomConnect together.",
  href: "/#offers",
  countdown: false,
  startsAt: undefined as string | undefined,
  endsAt: undefined as string | undefined,
};

export const promotion: Promotion = {
  enabled: true,
  planId: "bundle",
  label: "Bundle Savings",
  headline: "Two apps. One complete print shop.",
  description: "Design stickers, CVs and learning materials with PaperBloom. Print customer photos and documents straight from WhatsApp with BloomConnect.",
  images: [{ src: "/images/offers/bundle-offer.webp", alt: "PaperBloom and BloomConnect one-year bundle for LKR 3,000, saving LKR 398" }],
};

export function inWindow(window: Window, now: number) {
  const start = window.startsAt ? Date.parse(window.startsAt) : -Infinity;
  const end = window.endsAt ? Date.parse(window.endsAt) : Infinity;
  return now >= start && now < end;
}

