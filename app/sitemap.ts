import type { MetadataRoute } from "next";
import { areas } from "@/lib/content";
import { pages, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...areas.map((a) => `/practice-areas/${a.slug}`)].map((p) => ({ url: site + p }));
}
