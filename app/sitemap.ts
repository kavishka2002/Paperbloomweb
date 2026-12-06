import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { products } from "@/config/products";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return ["/", "/downloads/", "/about/", "/tutorials/", "/contact/", "/privacy/", "/terms/", "/license/", ...products.map((product) => "/products/" + product.id + "/")]
    .map((path) => ({ url: new URL(path, site.url).href }));
}
