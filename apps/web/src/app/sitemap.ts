import type { MetadataRoute } from "next";
import { work } from "@/components/editorial/work";
import { getSiteOrigin } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  return [
    { url: origin, lastModified: new Date() },
    ...work.map(({ slug }) => ({ url: `${origin}/work/${slug}`, lastModified: new Date() })),
    { url: `${origin}/shop`, lastModified: new Date() },
  ];
}
