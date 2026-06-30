import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/privacy-policy/", "/terms-and-conditions/"];

  return routes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date(),
      changeFrequency: route ? "yearly" : "monthly",
      priority: route ? 0.4 : 1
    }));
}
