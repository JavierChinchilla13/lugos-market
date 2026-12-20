import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable || !site.url) return [];
  return [{ url: `${site.url}/`, changeFrequency: "monthly", priority: 1 }];
}
