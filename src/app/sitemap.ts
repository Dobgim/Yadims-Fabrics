import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { legalSlugs } from "@/data/legal";
import { locations } from "@/data/locations";
import { guides } from "@/data/guides";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import { getAllProducts, getCollections } from "@/lib/queries/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();
  const absolute = (src: string) => (src.startsWith("http") ? src : `${base}${src}`);

  const staticRoutes: MetadataRoute.Sitemap = (
    [
      {
        url: base,
        changeFrequency: "weekly",
        priority: 1,
        images: [`${base}${DEFAULT_OG_IMAGE.url}`],
      },
      { url: `${base}/shop`, changeFrequency: "daily", priority: 0.9 },
      { url: `${base}/preorder`, changeFrequency: "daily", priority: 0.8 },
      { url: `${base}/collections`, changeFrequency: "weekly", priority: 0.8 },
      { url: `${base}/gallery`, changeFrequency: "weekly", priority: 0.6 },
      { url: `${base}/services`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${base}/about`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${base}/faqs`, changeFrequency: "monthly", priority: 0.6 },
      { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${base}/christmas`, changeFrequency: "daily", priority: 0.9 },
      { url: `${base}/cameroon`, changeFrequency: "weekly", priority: 0.9 },
      { url: `${base}/guides`, changeFrequency: "weekly", priority: 0.8 },
    ] satisfies MetadataRoute.Sitemap
  ).map((entry) => ({ ...entry, lastModified: now }));

  const [products, collections] = await Promise.all([getAllProducts(), getCollections()]);

  return [
    ...staticRoutes,
    // One page per region of Cameroon, so "fabric Douala", "tissu Bafoussam"
    // and the rest each have a page that answers them.
    ...guides.map((guide) => ({
      url: `${base}/guides/${guide.slug}`,
      lastModified: new Date(guide.published),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...locations.map((location) => ({
      url: `${base}/cameroon/${location.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...collections.map((collection) => ({
      url: `${base}/collections/${collection.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: collection.cover_image_url ? [absolute(collection.cover_image_url)] : undefined,
    })),
    ...products.map((product) => ({
      url: `${base}/shop/${product.slug}`,
      lastModified: new Date(product.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      // Image sitemap entries let the fabric photos be found in Google Images.
      images: product.images.slice(0, 6).map(absolute),
    })),
    ...legalSlugs.map((slug) => ({
      url: `${base}/${slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
