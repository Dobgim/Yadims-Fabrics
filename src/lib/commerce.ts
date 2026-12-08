import { formatPrice } from "@/lib/utils";
import type { ProductRow } from "@/types/database";

/**
 * Public prices: the single switch for Google Merchant Center readiness.
 *
 * The shop agrees prices on WhatsApp, so prices are hidden by default. Set
 * NEXT_PUBLIC_SHOW_PRICES=true (Vercel → Settings → Environment Variables,
 * then redeploy) and, everywhere at once:
 *   - fabric pages and shop cards show each fabric's price,
 *   - Product structured data carries the price,
 *   - /feeds/google-merchant.xml includes the price Merchant Center needs.
 * Merchant Center rejects a product whose landing page does not show the same
 * price as the feed, which is why all three follow this one switch.
 *
 * Read from a literal process.env reference so Next inlines it on the client.
 */
export const SHOW_PRICES = process.env.NEXT_PUBLIC_SHOW_PRICES === "true";

/** True when this product has a price that may be shown publicly. */
export function hasPublicPrice(product: Pick<ProductRow, "price">): boolean {
  return SHOW_PRICES && Number(product.price) > 0;
}

/** "45 000 FCFA / yard", or null when prices are hidden or not set. */
export function publicPriceLabel(
  product: Pick<ProductRow, "price" | "currency" | "unit">,
): string | null {
  if (!hasPublicPrice(product)) return null;
  return `${formatPrice(Number(product.price), product.currency || "XAF")} / ${product.unit}`;
}
