import { siteConfig } from "@/config/site";
import { deliveryCopy, locations, type Location } from "@/data/locations";
import { hasPublicPrice } from "@/lib/commerce";
import type { ProductRow } from "@/types/database";
import { DEFAULT_OG_IMAGE, HOME_DESCRIPTION, SEO_BRAND, SEO_KEYWORDS, productDescription } from "@/lib/seo";

// Characters that can break out of a <script> tag. The two separators are
// built from their code points so no literal U+2028/U+2029 byte ever appears
// in this source file (such a byte would itself break the parser).
const LINE_SEP = String.fromCharCode(0x2028);
const PARA_SEP = String.fromCharCode(0x2029);

const JSONLD_ESCAPES: Record<string, string> = {
  "<": "\u003c",
  ">": "\u003e",
  "&": "\u0026",
  [LINE_SEP]: "\u2028",
  [PARA_SEP]: "\u2029",
};

const JSONLD_UNSAFE = new RegExp(`[<>&${LINE_SEP}${PARA_SEP}]`, "g");

/**
 * Serialises JSON-LD safely for embedding in a `<script>` tag.
 *
 * `JSON.stringify` does not escape `<`, `>` or `&`, so a product name or
 * description containing `</script>` would close the tag and let anything
 * after it run as markup. The fields here are admin-authored, but "trusted
 * input" is the assumption that becomes stored XSS the day a second person can
 * edit the catalogue — so the breakout characters are replaced with their JSON
 * unicode escapes, which are still valid JSON and parse back identically.
 */
function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(JSONLD_UNSAFE, (ch) => JSONLD_ESCAPES[ch]);
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": ["Store", "ClothingStore"],
        "@id": `${siteConfig.url}/#store`,
        name: siteConfig.name,
        alternateName: [SEO_BRAND, "YADIMS", "YADIMS Fabrics Yaoundé"],
        description: HOME_DESCRIPTION,
        url: siteConfig.url,
        logo: `${siteConfig.url}/brand/yadims-logo.svg`,
        image: `${siteConfig.url}${DEFAULT_OG_IMAGE.url}`,
        telephone: siteConfig.contact.phone,
        email: siteConfig.contact.email,
        slogan: siteConfig.tagline,
        currenciesAccepted: siteConfig.currency,
        paymentAccepted: "Cash, Mobile Money, Bank Transfer",
        keywords: SEO_KEYWORDS.slice(0, 12).join(", "),
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address.line1,
          addressLocality: "Yaoundé",
          addressRegion: "Centre",
          addressCountry: "CM",
        },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.contact.mapQuery)}`,
        areaServed: [
          ...locations.map((l) => ({ "@type": "City", name: l.city })),
          ...locations.map((l) => ({
            "@type": "AdministrativeArea",
            name: `${l.region} Region, Cameroon`,
          })),
          { "@type": "Country", name: "Cameroon" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phone,
          contactType: "sales",
          areaServed: "CM",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:30",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "08:00",
            closes: "19:00",
          },
        ],
        sameAs: [siteConfig.social.instagram, siteConfig.social.facebook, siteConfig.social.tiktok],
      }}
    />
  );
}

/** Names the site itself, and tells Google the shop search can be used from results. */
export function WebsiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        alternateName: SEO_BRAND,
        url: siteConfig.url,
        inLanguage: "en",
        publisher: { "@id": `${siteConfig.url}/#store` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteConfig.url}/shop?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      }}
    />
  );
}

export function ProductJsonLd({ product }: { product: ProductRow }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.description || product.short_description || productDescription(product),
        sku: product.sku ?? undefined,
        image: product.images,
        material: product.material ?? undefined,
        color: product.colors.join(", ") || undefined,
        brand: { "@type": "Brand", name: SEO_BRAND },
        category: product.material ?? "Fabric",
        keywords: [...product.tags, "fabric Yaoundé", "fabric Cameroon"].join(", "),
        offers: {
          "@type": "Offer",
          url: `${siteConfig.url}/shop/${product.slug}`,
          // A price only when public prices are switched on (see
          // lib/commerce.ts): it must match what the page shows. Otherwise
          // none is asserted; availability still says the fabric is in stock.
          ...(hasPublicPrice(product)
            ? {
                price: Number(product.price),
                priceCurrency: product.currency || "XAF",
                itemCondition: "https://schema.org/NewCondition",
              }
            : {}),
          availability:
            product.stock_quantity > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          areaServed: "CM",
          seller: { "@id": `${siteConfig.url}/#store` },
        },
        // No aggregateRating either — the shop has no reviews to cite, and
        // publishing one would assert something to search engines nothing backs.
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${siteConfig.url}${item.href}`,
        })),
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }}
    />
  );
}

/**
 * Fabric sales delivered to one city. The provider is the Yaoundé store, so
 * the page claims a service area, never a branch that does not exist.
 */
export function LocationServiceJsonLd({ location }: { location: Location }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${siteConfig.url}/cameroon/${location.slug}#service`,
        name: `Lace and wedding fabric delivery to ${location.city}`,
        serviceType: "Fabric sales and delivery",
        description: location.description,
        url: `${siteConfig.url}/cameroon/${location.slug}`,
        provider: { "@id": `${siteConfig.url}/#store` },
        areaServed: [
          {
            "@type": "City",
            name: location.city,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: `${location.region} Region, Cameroon`,
            },
          },
          ...location.towns.map((town) => ({ "@type": "City", name: town })),
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: siteConfig.contact.phone,
          serviceUrl: `${siteConfig.url}/cameroon/${location.slug}`,
        },
        termsOfService: `${siteConfig.url}/shipping-policy`,
        disambiguatingDescription: `${deliveryCopy[location.tier].label} to ${location.city}.`,
      }}
    />
  );
}

/** An article in the Fabric Guide, published by the store. */
export function ArticleJsonLd({
  slug,
  headline,
  description,
  published,
  image,
}: {
  slug: string;
  headline: string;
  description: string;
  published: string;
  image: string;
}) {
  const url = `${siteConfig.url}/guides/${slug}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#article`,
        headline,
        description,
        url,
        mainEntityOfPage: url,
        datePublished: published,
        dateModified: published,
        inLanguage: "en",
        image: image.startsWith("http") ? image : `${siteConfig.url}${image}`,
        author: { "@id": `${siteConfig.url}/#store` },
        publisher: { "@id": `${siteConfig.url}/#store` },
      }}
    />
  );
}
