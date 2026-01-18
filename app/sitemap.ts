import { MetadataRoute } from "next";
import { tools } from "./config/tools.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://imagetools.co.in/";

  const toolUrls = tools.map((tool) => ({
    url: `${baseUrl}${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...toolUrls,
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
