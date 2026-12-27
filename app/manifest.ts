import type { MetadataRoute } from "next";
import { withBase } from "@/lib/path";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "樂觀堂 Lak Arts · 千年硯韻",
    short_name: "Lak Arts",
    lang: "zh-Hant",
    start_url: withBase("/"),
    display: "browser",
    background_color: "#F4F5F0",
    theme_color: "#F4F5F0",
    icons: [{ src: withBase("/logo-192.png"), sizes: "192x192", type: "image/png" }],
  };
}
