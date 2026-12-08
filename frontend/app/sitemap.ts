import type { MetadataRoute } from "next";
import { apps } from "@/lib/apps";
import { getCatalog } from "@/lib/server/catalog";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const products = (await getCatalog()).filter((p) => p.active);
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...["privacy", "terms", "refunds"].map((s) => ({ url: `${siteUrl}/${s}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.3 })),
    ...apps.map((a) => ({ url: `${siteUrl}/apps/${a.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...products.map((p) => ({ url: `${siteUrl}/shop/${p.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
