import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://lakarts.studio";
  const lastModified = new Date("2026-06-16");
  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/learn`,
      lastModified: new Date("2026-12-24"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
