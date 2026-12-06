import type { Metadata } from "next";
import "./globals.css";
import { Navbar, Footer, WhatsAppFloat } from "@/components/site";
import { AnnouncementBar } from "@/components/promotion";
import { site } from "@/config/site";

const title = site.name + " | Design, Print & Grow";
export const metadata: Metadata = {
  title: { default: title, template: "%s | " + site.name },
  description: site.description,
  metadataBase: new URL(site.url || "http://localhost:3000"),
  openGraph: { title, description: site.description, siteName: site.name, type: "website", images: [{ url: site.socialImage, width: 1200, height: 630, alt: "PaperBloom and BloomConnect software previews" }] },
  twitter: { card: "summary_large_image", title, description: site.description, images: [site.socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip-nav" href="#main-content">Skip to content</a>
    <AnnouncementBar />
    <Navbar />
    {children}
    <Footer />
    <WhatsAppFloat />
  </body></html>;
}

