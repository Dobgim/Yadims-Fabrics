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
      ? "Christmas & New Year fabrics, order early for delivery before the 25th"
      : "New Year fabrics, still time to order for the 31st",
    headlineFr: beforeChristmas
      ? "Tissus de fête pour Noël et le Nouvel An, commandez tôt"
      : "Tissus pour la Saint-Sylvestre, il est encore temps de commander",
  };
}

/** "17 December"-style order-by dates for a delivery tier. */
export function festiveCutoffs(tier: DeliveryTier) {
  return {
    christmas: `${CHRISTMAS_CUTOFF[tier]} December`,
    newYear: `${NEW_YEAR_CUTOFF[tier]} December`,
  };
}

/* ------------------------------------------------------------------ */
/* Message of the day                                                  */
/* ------------------------------------------------------------------ */

export interface DailyMessage {
  title: string;
  titleFr: string;
  body: string;
}

/**
 * One headline per weekday (index 0 = Sunday), so a returning visitor sees
 * something new each day. Kept to what is true every week: opening hours,
 * delivery, WhatsApp. The festive set runs during the season.
 */
const FESTIVE_DAYS: DailyMessage[] = [
  {
    title: "Sunday: plan your Christmas outfits",
    titleFr: "Dimanche : préparez vos tenues de fête",
    body: "Send us your styles on WhatsApp today, we reply first thing Monday at 8:00.",
  },
  {
    title: "Start your week with YADIMS Fabrics",
    titleFr: "Commencez la semaine avec YADIMS Fabrics",
    body: "Choose your Christmas lace on Monday and your tailor has the whole week to sew it.",
  },
  {
    title: "Tuesday is for choosing your festive lace",
    titleFr: "Mardi, choisissez votre dentelle de fête",
    body: "Beaded, French, sequin and tulle lace, ask us for photos and video of any bolt.",
  },
  {
    title: "Midweek: dress the whole family alike",
    titleFr: "Mercredi : toute la famille assortie",
    body: "Tell us how many people. One dye lot, every piece matching, delivered together.",
  },
  {
    title: "Thursday: your tailor is filling up",
    titleFr: "Jeudi : votre couturier est très demandé",
    body: "December is the busiest month for tailors. Order your fabric today, sew it in time.",
  },
  {
    title: "Friday: fabric today, tailor this weekend",
    titleFr: "Vendredi : le tissu aujourd'hui, le couturier ce week-end",
    body: "Same-day delivery in Yaoundé, next day in Douala, 2 to 4 days to every other region.",
  },
  {
    title: "Saturday at Tam-Tam, open until 19:00",
    titleFr: "Samedi à Tam-Tam, ouvert jusqu'à 19h",
    body: "Come and feel the cloth opposite Bali Hotel, or order on WhatsApp from home.",
  },
];

const EVERYDAY_DAYS: DailyMessage[] = [
  {
    title: "Sunday: plan the week's outfits",
    titleFr: "Dimanche : préparez vos tenues",
    body: "Send us your styles on WhatsApp today, we reply first thing Monday at 8:00.",
  },
  {
    title: "Start your week with YADIMS Fabrics",
    titleFr: "Commencez la semaine avec YADIMS Fabrics",
    body: "Choose your fabric on Monday and your tailor has the whole week to sew it.",
  },
  {
    title: "Tuesday is for lace",
    titleFr: "Mardi, c'est la dentelle",
    body: "Beaded, French, sequin and tulle lace, ask us for photos and video of any bolt.",
  },
  {
    title: "Midweek: planning a wedding or event?",
    titleFr: "Mercredi : un mariage ou un événement ?",
    body: "Tell us how many people. One dye lot, every piece matching, delivered together.",
  },
  {
    title: "Thursday: get ahead of the weekend",
    titleFr: "Jeudi : prenez de l'avance sur le week-end",
    body: "Order today and your fabric is with your tailor before Saturday.",
  },
  {
    title: "Friday: fabric today, tailor this weekend",
    titleFr: "Vendredi : le tissu aujourd'hui, le couturier ce week-end",
    body: "Same-day delivery in Yaoundé, next day in Douala, 2 to 4 days to every other region.",
  },
  {
    title: "Saturday at Tam-Tam, open until 19:00",
    titleFr: "Samedi à Tam-Tam, ouvert jusqu'à 19h",
    body: "Come and feel the cloth opposite Bali Hotel, or order on WhatsApp from home.",
  },
];

/** Day of the week in the shop's time zone, 0 = Sunday. */
export function shopWeekday(now = new Date()): number {
  const name = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Douala",
    weekday: "short",
  }).format(now);
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(name);
}

export function dailyMessage(weekday: number, festive: boolean): DailyMessage {
  const set = festive ? FESTIVE_DAYS : EVERYDAY_DAYS;
  return set[((weekday % 7) + 7) % 7];
}

/* ------------------------------------------------------------------ */
/* Countdown and offer                                                 */
/* ------------------------------------------------------------------ */

/**
 * The next holiday to count down to, as a UTC timestamp. Midnight in Yaoundé
 * (UTC+1) is 23:00 UTC the evening before.
 */
export function countdownTarget(now = new Date()): { label: string; labelFr: string; at: number } {
  const { year, month, day } = shopToday(now);
  const christmas = Date.UTC(year, 11, 24, 23);
  if (month < 12 || day <= 24) {
    return { label: "Christmas", labelFr: "Noël", at: christmas };
  }
  return { label: "New Year", labelFr: "Nouvel An", at: Date.UTC(year, 11, 31, 23) };
}

/**
 * The festive offer line. Prices are agreed per customer on WhatsApp, so this
 * invites the customer to ask rather than promising a figure. When the shop
 * decides on a real discount, write it here (e.g. "10% off all lace until
 * 24 December") and it appears everywhere at once.
 */
export const FESTIVE_OFFER = {
  text: "Special Christmas prices, ask for yours on WhatsApp",
  textFr: "Prix spéciaux de Noël, demandez sur WhatsApp",
};

/**
 * The New Year greeting for the welcome pop-up. In December it looks ahead
 * ("Shop with us into 2027"); in the first half of January it wishes a happy
 * New Year. The year is computed, so it never needs editing.
 */
export function newYearGreeting(now = new Date()):
  | { year: number; ahead: boolean; title: string; titleFr: string }
  | null {
  const { year, month, day } = shopToday(now);
  if (month === 12) {
    const next = year + 1;
    return {
      year: next,
      ahead: true,
      title: `Shop with us into ${next} and be satisfied`,
      titleFr: `Entrez en ${next} avec YADIMS Fabrics`,
    };
  }
  if (month === 1 && day <= 15) {
    return {
      year,
      ahead: false,
      title: `Happy New Year ${year}! Start the year in style with YADIMS Fabrics`,
      titleFr: `Bonne année ${year} ! Commencez l'année avec élégance`,
    };
  }
  return null;
}
