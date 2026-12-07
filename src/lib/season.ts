import type { DeliveryTier } from "@/data/locations";

/**
 * The end-of-year selling season: Christmas and New Year.
 *
 * Banners and order-by dates show from 15 November to 31 December and switch
 * themselves off afterwards, so nothing needs editing each year. The order-by
 * days are the delivery promise from the shipping policy counted back from
 * the holiday, with a day of margin: same-day (Yaoundé), next-day (Douala),
 * two to four working days (every other region).
 */

const CHRISTMAS_CUTOFF: Record<DeliveryTier, number> = {
  "same-day": 23,
  "next-day": 22,
  standard: 17,
};

const NEW_YEAR_CUTOFF: Record<DeliveryTier, number> = {
  "same-day": 30,
  "next-day": 29,
  standard: 23,
};

/** "Now" in the shop's own time zone, as calendar parts. */
function shopToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Douala",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

export interface FestiveSeason {
  year: number;
  /** True until Christmas Day; afterwards only the New Year applies. */
  beforeChristmas: boolean;
  /** Headline for the current moment in the season. */
  headline: string;
  headlineFr: string;
}

/** The season if it is running now, otherwise `null`. */
export function getFestiveSeason(now = new Date()): FestiveSeason | null {
  const { year, month, day } = shopToday(now);
  const inSeason = (month === 11 && day >= 15) || month === 12;
  if (!inSeason) return null;

  const beforeChristmas = month === 11 || day <= 24;
  return {
    year,
    beforeChristmas,
    headline: beforeChristmas
      ? "Christmas & New Year fabrics — order early for delivery before the 25th"
      : "New Year fabrics — still time to order for the 31st",
    headlineFr: beforeChristmas
      ? "Tissus de fête pour Noël et le Nouvel An — commandez tôt"
      : "Tissus pour la Saint-Sylvestre — il est encore temps de commander",
  };
}

/** "17 December"-style order-by dates for a delivery tier. */
export function festiveCutoffs(tier: DeliveryTier) {
  return {
    christmas: `${CHRISTMAS_CUTOFF[tier]} December`,
    newYear: `${NEW_YEAR_CUTOFF[tier]} December`,
  };
}
