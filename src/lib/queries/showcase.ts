import "server-only";

import { cache } from "react";

import { getGalleryItems } from "@/lib/queries/content";
import { getAllProducts } from "@/lib/queries/products";
import { productImageAlt } from "@/lib/seo";
import type { GalleryItemRow } from "@/types/database";

/** A gallery photograph, optionally pointing at the fabric it shows. */
export type ShowcaseItem = GalleryItemRow & { href?: string };

/**
 * Every real photograph the shop has published: the gallery uploads plus each
 * photo of each fabric for sale. Nothing here is stock — it is the shop's own
 * cloth — and fabric photos link to the fabric so a visitor can order it.
 *
 * Ordered so the first screen is varied: one photo of every fabric, then the
 * shop's gallery, then the remaining angles of each fabric.
 */
export const getShowcasePhotos = cache(async (limit?: number): Promise<ShowcaseItem[]> => {
  const [gallery, products] = await Promise.all([getGalleryItems(), getAllProducts()]);

  const fabricPhoto = (product: (typeof products)[number], index: number): ShowcaseItem => ({
    id: `${product.id}-${index}`,
    title: product.name,
    caption: productImageAlt(product, index),
    image_url: product.images[index],
    category: "Fabrics",
    aspect: index % 3 === 1 ? "square" : "portrait",
    position: index,
    is_published: true,
    created_at: product.updated_at,
    href: `/shop/${product.slug}`,
  });

  const firsts = products.filter((p) => p.images.length).map((p) => fabricPhoto(p, 0));
  const rest = products.flatMap((p) => p.images.slice(1).map((_, i) => fabricPhoto(p, i + 1)));

  const seen = new Set<string>();
  const all = [...firsts, ...gallery, ...rest].filter((item) =>
    seen.has(item.image_url) ? false : (seen.add(item.image_url), true),
  );
  return limit ? all.slice(0, limit) : all;
});

/**
 * `count` photo URLs for decorating a text-heavy page, starting at a point
 * chosen by `seed` so different pages show different cloth. Falls back to
 * the house gown still when no photos are published.
 */
export async function getPagePhotos(seed: string, count: number): Promise<string[]> {
  const photos = await getShowcasePhotos().catch(() => [] as ShowcaseItem[]);
  if (!photos.length) return Array.from({ length: count }, () => "/brand/hero-dresses-poster.jpg");
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return Array.from({ length: count }, (_, i) => photos[(hash + i * 3) % photos.length].image_url);
}
