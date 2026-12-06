export const site = {
  name: "PaperBloom",
  // Set to the public HTTPS origin before deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL || "",
  description: "Windows software for Sri Lankan bookshops and print centres. Design with PaperBloom and print from WhatsApp with BloomConnect.",
  socialImage: "/images/brand/paperbloom-social.jpg",
  stickyMobileActions: true,
  phone: "076 766 0922",
  phoneInternational: "+94767660922",
  whatsappNumber: "94767660922",
  email: "",
  socials: [] as { label: string; url: string }[],
  bankTransfer: {
    bank: "Bank of Ceylon",
    branch: "Akuressa (613)",
    account: "0087071684",
    holder: "MR M L K SANDARUWAN",
  } as { bank: string; branch: string; account: string; holder: string } | null,
  reviews: [] as { name: string; shop: string; quote: string; image?: string }[],
};

export function whatsappUrl(message = "") {
  const base = "https://wa.me/" + site.whatsappNumber;
  return message ? base + "?text=" + encodeURIComponent(message) : base;
}

export const support = { email: site.email, whatsappUrl: whatsappUrl(), businessHours: "" };
