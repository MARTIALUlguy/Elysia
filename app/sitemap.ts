import type { MetadataRoute } from "next";
import { getAllStaticParams } from "@/lib/content";
import { CATEGORIES } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wiki-elysia.vercel.app";

  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    ...CATEGORIES.map((c) => ({
      url: `${base}/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getAllStaticParams().map(({ categorie, slug }) => ({
      url: `${base}/${categorie}/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
