import type { MetadataRoute } from "next";
import { footer, nav } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  if (!origin) return [];

  const paths = new Set([
    "/",
    ...nav.map(({ href }) => href),
    ...Object.values(footer).flatMap((links) => links.map(({ href }) => href)),
    "/creators/apply",
  ]);
  paths.delete("/coins");

  return Array.from(paths, (path) => ({ url: `${origin}${path}` }));
}
