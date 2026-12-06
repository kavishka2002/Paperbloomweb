import type { ProductId } from "./products";

export type PlanId = ProductId | "bundle";

export type Plan = {
  id: PlanId;
  enabled: boolean;
  products: ProductId[];
  name?: string;
  price?: number;
  originalPrice?: number;
  compareStandalone?: boolean;
  label?: string;
  licenseMonths: number;
  highlights: string[];
  support?: string;
  updates?: string;
  paymentUrl?: string;
  requestDeviceId?: boolean;
};

export const currency = "LKR";

export const plans: Plan[] = [
  {
    id: "paperbloom", products: ["paperbloom"], enabled: true,
    price: 1499, originalPrice: 2499, label: "Special Offer", licenseMonths: 12, requestDeviceId: true,
    highlights: ["Sticker and label design", "CVs, documents and learning materials", "PDF and photo printing tools"],
    support: "WhatsApp purchase and activation support",
  },
  {
    id: "bloomconnect", products: ["bloomconnect"], enabled: true,
    price: 1899, licenseMonths: 12, requestDeviceId: true,
    highlights: ["Print directly from WhatsApp", "Automatic price calculation and bills", "Track print jobs and customer orders"],
    support: "WhatsApp purchase and activation support",
  },
  {
    id: "bundle", products: ["paperbloom", "bloomconnect"], enabled: true, price: 3000, compareStandalone: true,
    name: "PaperBloom Complete Business Bundle", label: "Bundle Savings", licenseMonths: 12, requestDeviceId: true,
    highlights: ["PaperBloom design and document tools", "BloomConnect print shop workflow"],
  },
];

export function planPrice(plan: Plan): number | null {
  return plan.enabled && typeof plan.price === "number" && Number.isFinite(plan.price) && plan.price > 0 ? plan.price : null;
}

export function savings(plan: Plan) {
  const price = planPrice(plan);
  const standalone = plans.filter((option) => option.id !== "bundle" && plan.products.includes(option.products[0]) && option.licenseMonths === plan.licenseMonths).map(planPrice);
  const original = plan.compareStandalone && standalone.length === plan.products.length && standalone.every((value) => value !== null)
    ? standalone.reduce<number>((total, value) => total + (value ?? 0), 0)
    : plan.originalPrice;
  if (price === null || !original || !Number.isFinite(original) || original <= price) return null;
  return { original, amount: original - price, percent: Math.floor((original - price) / original * 100) };
}

export const money = (value: number) => currency + " " + new Intl.NumberFormat("en-LK", { maximumFractionDigits: 2 }).format(value);
export const licenseDuration = (months: number) => months === 12 ? "1-year license" : months + "-month license";


