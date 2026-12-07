import type { MetadataRoute } from "next";

const SITE_URL = "https://kyekye-logistics-dave-da3c.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL + "/", lastModified: new Date("2026-12-07"), changeFrequency: "weekly", priority: 1 },
    { url: SITE_URL + "/admin", lastModified: new Date("2026-12-07"), changeFrequency: "monthly", priority: 0.3 },
    { url: SITE_URL + "/customer", lastModified: new Date("2026-12-07"), changeFrequency: "monthly", priority: 0.3 },
  ];
}
