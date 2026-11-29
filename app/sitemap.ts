import type { MetadataRoute } from "next";
import { getAllPages } from "@/lib/content";
import { site, tracks } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  return [
    { url: u("/") },
    { url: u("/problems/") },
    { url: u("/questions/") },
    { url: u("/contribute/") },
    ...tracks.map((t) => ({ url: u(`/learn/${t.slug}/`) })),
    ...getAllPages().map((p) => ({ url: u(`/learn/${p.track}/${p.slug}/`), lastModified: p.frontmatter.lastReviewed || undefined })),
  ];
}
