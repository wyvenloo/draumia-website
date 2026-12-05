import type { MetadataRoute } from "next";
import { getSitemapUrls } from "@/content/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapUrls().map((url) => ({
    url,
    changeFrequency: "monthly",
    priority: url.endsWith("/cn") || url.endsWith(".com/") ? 1 : 0.7,
  }));
}
