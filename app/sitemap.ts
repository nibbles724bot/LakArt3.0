import { SITE_URL } from "@/lib/path";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const lastModified = new Date("2026-12-27");
  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/learn`,
      lastModified: new Date("2026-12-27"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
