import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import type { ProductRow } from "@/types/database";

/**
 * Search-engine copy and helpers, kept in one place so every page speaks the
 * same keywords and the same place name.
 *
 * The phrases are the ones a customer in Cameroon actually types: the cloth
 * (lace, beaded lace, brocade, aso-ebi), the occasion (wedding, bridal,
 * traditional) and the place (Yaoundé, Cameroon) — plus the French forms,
 * because most of Yaoundé searches in French.
 */

export const SEO_BRAND = "YADIMS Fabrics";
export const SEO_PLACE = "Yaoundé, Cameroon";

/** Default social preview — a 1280×720 still of the shop's gowns. */
export const DEFAULT_OG_IMAGE = {
  url: "/brand/hero-dresses-poster.jpg",
  width: 1280,
  height: 720,
  alt: "Luxury lace and bridal fabrics at YADIMS Fabrics & Seams, Yaoundé, Cameroon",
};

export const HOME_TITLE = "YADIMS Fabrics | Luxury Lace & Bridal Fabric Store in Yaoundé";

export const HOME_DESCRIPTION =
  "Luxury lace, beaded bridal lace, brocade and aso-ebi fabrics at YADIMS Fabrics, Yaoundé. Order on WhatsApp — delivered to Douala, Buea, Bamenda & all 10 regions.";

export const SEO_KEYWORDS = [
  // English
  "fabric store Yaoundé",
  "fabric shop in Yaoundé",
  "fabric store Cameroon",
  "lace fabric Cameroon",
  "luxury lace Yaoundé",
  "beaded lace fabric",
  "bridal lace fabric",
  "wedding fabric Cameroon",
  "French lace",
  "sequin net lace",
  "tulle lace",
  "aso-ebi fabric",
  "traditional wedding fabric",
  "brocade fabric",
  "jacquard damask brocade",
  "African lace fabric",
  "wholesale fabric supplier Cameroon",
  "buy fabric online Cameroon",
  // French
  "tissu Yaoundé",
  "magasin de tissus Yaoundé",
  "boutique de tissus Cameroun",
  "dentelle Cameroun",
  "dentelle perlée",
  "dentelle de mariage",
  "tissu de mariage Cameroun",
  "brocart",
  "tissu en gros Cameroun",
  // Every region — the shop delivers to all ten
  "fabric shop Douala",
  "lace fabric Douala",
  "fabric shop Buea",
  "lace fabric Limbe",
  "fabric shop Bamenda",
  "wedding fabric Bamenda",
  "tissu Bafoussam",
  "tissu Garoua",
  "tissu Maroua",
  "tissu Ngaoundéré",
  "tissu Bertoua",
  "tissu Ebolowa",
  "dentelle Douala",
  "Christmas fabric Cameroon",
  "tissus de fête Cameroun",
];

/** Cuts text to `max` characters at a word boundary, adding an ellipsis. */
export function clampText(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:—–-]+$/, "")}…`;
}

/**
 * Full metadata for a page: title, description, canonical, and Open Graph /
 * Twitter cards that point at *this* page.
 *
 * Next merges metadata shallowly, so a page that sets no `openGraph` of its
 * own inherits the homepage's — and every share on WhatsApp or Facebook would
 * show the homepage title and link. Building all of it here avoids that.
 */
export function pageMetadata({
  title,
  description,
  path,
  images,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  images?: { url: string; alt?: string; width?: number; height?: number }[];
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SEO_BRAND}`;
  const ogImages = images?.length ? images : [DEFAULT_OG_IMAGE];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ogImages.map((image) => image.url),
    },
  };
}

/**
 * A product's full search title (used as an absolute title): the fabric's own
 * name first, then the brand and the place — about 70 characters at most.
 */
export function productTitle(product: Pick<ProductRow, "name">): string {
  return `${clampText(product.name, 46)} | ${SEO_BRAND} Yaoundé`;
}

/** A ≤160-character description that always names the place and how to buy. */
export function productDescription(
  product: Pick<ProductRow, "short_description" | "description" | "name">,
): string {
  let lead = product.short_description || product.description || product.name;
  // A one-line blurb says too little on its own; lead with the fabric's name.
  if (lead.length < 70 && !lead.toLowerCase().includes(product.name.toLowerCase())) {
    lead = `${product.name}. ${lead}`;
  }
  return describeWithTail(lead, " Buy in Yaoundé or order on WhatsApp — delivery across Cameroon.");
}

/** `lead`, cut so that `lead + tail` stays within 160 characters, as a sentence. */
export function describeWithTail(lead: string, tail: string): string {
  const body = clampText(lead, 159 - tail.length);
  return `${/[.!?…]$/.test(body) ? body : `${body}.`}${tail}`;
}

/**
 * Descriptive alt text for a product photo: the name, what the cloth is and
 * its colours, and where it is sold. Written to describe the image to a
 * person first — search engines read it the same way.
 */
export function productImageAlt(
  product: Pick<ProductRow, "name" | "material" | "colors">,
  index = 0,
): string {
  const parts = [product.name];
  const material = product.material?.trim();
  if (material && !product.name.toLowerCase().includes(material.toLowerCase())) {
    parts.push(`${material} fabric`);
  }
  const colours = product.colors.slice(0, 2).join(" and ");
  if (colours) parts.push(`in ${colours.toLowerCase()}`);
  const view = index > 0 ? ` (view ${index + 1})` : "";
  return `${parts.join(", ")}${view} — YADIMS Fabrics, Yaoundé`;
}
