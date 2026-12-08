import { siteConfig } from "@/config/site";
import { SHOW_PRICES, hasPublicPrice } from "@/lib/commerce";
import { getAllProducts, getCategories, getCollections } from "@/lib/queries/products";
import { clampText, productDescription } from "@/lib/seo";

/**
 * Google Merchant Center product feed (RSS 2.0 with the g: namespace).
 *
 *   https://www.yadimsfabrics.com/feeds/google-merchant.xml
 *
 * Add it in Merchant Center → Products → Add products → From a file → enter a
 * link (scheduled fetch, daily). It is built from the live catalogue, so a
 * fabric added in the admin appears in the next fetch.
 *
 * Price is required by Merchant Center and must match the landing page. It is
 * only written when public prices are switched on (lib/commerce.ts); until
 * then the feed lists the products without a price, so the setup can be
 * checked, and Merchant Center will report "missing price" for each.
 *
 * Pre-order fabrics are left out: Merchant Center needs an exact availability
 * date for pre-orders, and the shop confirms that per order.
 */

export const revalidate = 3600;

const BRAND = "YADIMS Fabrics";
// Google product taxonomy, by path (accepted in place of the numeric id).
const GOOGLE_CATEGORY =
  "Arts & Entertainment > Hobbies & Creative Arts > Arts & Crafts > Art & Crafting Materials > Textiles > Fabric";

/** Merchant Center units for unit pricing; units without one are omitted. */
const UNIT_CODES: Record<string, string> = { yard: "yd", metre: "m", meter: "m" };

function xml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    // Characters XML 1.0 does not allow.
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
}

const absolute = (src: string) => (src.startsWith("http") ? src : `${siteConfig.url}${src}`);

export async function GET() {
  const [products, categories, collections] = await Promise.all([
    getAllProducts(),
    getCategories(),
    getCollections(),
  ]);
  const categoryName = new Map(categories.map((c) => [c.id, c.name]));
  const collectionName = new Map(collections.map((c) => [c.id, c.name]));

  const items = products
    .filter((p) => !p.is_preorder && p.images.length > 0)
    .map((p) => {
      const link = `${siteConfig.url}/shop/${p.slug}`;
      const description = clampText(
        p.description || p.short_description || productDescription(p),
        4900,
      );
      const productType = [
        "Fabric",
        p.category_id ? categoryName.get(p.category_id) : null,
        p.collection_id ? collectionName.get(p.collection_id) : null,
      ]
        .filter(Boolean)
        .join(" > ");
      const unit = UNIT_CODES[p.unit?.toLowerCase()];

      const fields: string[] = [
        `<g:id>${xml(p.sku || p.id)}</g:id>`,
        `<title>${xml(clampText(p.name, 150))}</title>`,
        `<description>${xml(description)}</description>`,
        `<link>${xml(link)}</link>`,
        `<g:image_link>${xml(absolute(p.images[0]))}</g:image_link>`,
        ...p.images
          .slice(1, 11)
          .map((img) => `<g:additional_image_link>${xml(absolute(img))}</g:additional_image_link>`),
        `<g:availability>${p.stock_quantity > 0 ? "in_stock" : "out_of_stock"}</g:availability>`,
        `<g:condition>new</g:condition>`,
        `<g:brand>${xml(BRAND)}</g:brand>`,
        `<g:identifier_exists>no</g:identifier_exists>`,
        `<g:google_product_category>${xml(GOOGLE_CATEGORY)}</g:google_product_category>`,
        `<g:product_type>${xml(productType)}</g:product_type>`,
      ];

      if (hasPublicPrice(p)) {
        fields.push(`<g:price>${Math.round(Number(p.price))} ${xml(p.currency || "XAF")}</g:price>`);
        if (unit) {
          // The price is for one unit (one yard, one metre).
          fields.push(`<g:unit_pricing_measure>1 ${unit}</g:unit_pricing_measure>`);
          fields.push(`<g:unit_pricing_base_measure>1 ${unit}</g:unit_pricing_base_measure>`);
        }
      }
      if (p.colors.length) fields.push(`<g:color>${xml(p.colors.slice(0, 3).join("/"))}</g:color>`);
      if (p.material) fields.push(`<g:material>${xml(clampText(p.material, 200))}</g:material>`);

      return `    <item>\n      ${fields.join("\n      ")}\n    </item>`;
    });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${xml(siteConfig.name)}</title>
    <link>${xml(siteConfig.url)}</link>
    <description>${xml(`Fabrics from ${siteConfig.name}, Yaoundé, Cameroon.${SHOW_PRICES ? "" : " Prices hidden: set NEXT_PUBLIC_SHOW_PRICES=true to publish them."}`)}</description>
${items.join("\n")}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
