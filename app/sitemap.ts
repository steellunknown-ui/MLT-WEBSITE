import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/url";
import { getMediaArticles } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl().replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/journey`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/ventures`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/achievements`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/media`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const mediaRoutes: MetadataRoute.Sitemap = getMediaArticles().map((article) => ({
    url: `${baseUrl}/media/${article.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...mediaRoutes];
}
