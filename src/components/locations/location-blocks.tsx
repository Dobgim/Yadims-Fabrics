import Link from "next/link";
import { ArrowRight, Gift, MapPin } from "lucide-react";

import { siteConfig } from "@/config/site";
import { deliveryCopy, locations, type Location } from "@/data/locations";
import { festiveCutoffs, getFestiveSeason } from "@/lib/season";
import { cn, whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/** WhatsApp link that tells the shop straight away where the customer is. */
export function locationWhatsappHref(location?: Location, extra = "") {
  const where = location ? ` I am in ${location.city}.` : "";
  return whatsappLink(
    siteConfig.contact.whatsapp,
    `Hello YADIMS —${where} I would like to order fabric${extra}. Please send me photos and prices.`,
  );
}

/**
 * Christmas / New Year strip. Renders nothing outside the season. With a
 * `location` it shows that place's order-by dates; without one, a general
 * message linking to the full table.
 */
export function FestiveBanner({
  location,
  className,
}: {
  location?: Location;
  className?: string;
}) {
  const season = getFestiveSeason();
  if (!season) return null;

  const cutoffs = location ? festiveCutoffs(location.tier) : null;

  return (
    <section className={cn("border-y border-gold-400/30 bg-brand-900 text-white", className)}>
      <div className="container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-400 text-brand-900">
            <Gift className="h-5 w-5" aria-hidden />
          </span>
          <div>
            <p className="font-display text-xl text-white md:text-2xl">{season.headline}</p>
            <p lang="fr" className="mt-1 text-sm text-white/60">
              {season.headlineFr}
            </p>
            {location && cutoffs ? (
              <p className="mt-3 text-sm text-white/80">
                For delivery in {location.city}:{" "}
                {season.beforeChristmas ? (
                  <>
                    order by <strong className="text-gold-400">{cutoffs.christmas}</strong> for
                    Christmas,{" "}
                  </>
                ) : null}
                by <strong className="text-gold-400">{cutoffs.newYear}</strong> for the New Year.
              </p>
            ) : (
              <p className="mt-3 text-sm text-white/80">
                We deliver to all ten regions of Cameroon.{" "}
                <Link href="/christmas" className="link-underline text-gold-400">
                  See the order-by date for your town
                </Link>
                .
              </p>
            )}
          </div>
        </div>
        <Button asChild variant="luxe" className="shrink-0">
          <a
            href={locationWhatsappHref(location, " for the festive season")}
            target="_blank"
            rel="noreferrer noopener"
          >
            <WhatsAppIcon /> Order on WhatsApp
          </a>
        </Button>
      </div>
    </section>
  );
}

/** Every region's delivery time and festive order-by dates in one table. */
export function CutoffTable({ showFestive }: { showFestive: boolean }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-border">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <thead className="bg-secondary/60 text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            <th scope="col" className="px-5 py-4 font-medium">
              City / Region
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Delivery
            </th>
            {showFestive ? (
              <>
                <th scope="col" className="px-5 py-4 font-medium">
                  Order by — Christmas
                </th>
                <th scope="col" className="px-5 py-4 font-medium">
                  Order by — New Year
                </th>
              </>
            ) : null}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {locations.map((location) => {
            const cutoffs = festiveCutoffs(location.tier);
            return (
              <tr key={location.slug}>
                <th scope="row" className="px-5 py-4 font-normal">
                  <Link
                    href={`/cameroon/${location.slug}`}
                    className="link-underline font-medium text-foreground"
                  >
                    {location.city}
                  </Link>
                  <span className="text-muted-foreground"> · {location.region}</span>
                </th>
                <td className="px-5 py-4 text-muted-foreground">
                  {deliveryCopy[location.tier].label}
                </td>
                {showFestive ? (
                  <>
                    <td className="px-5 py-4 tabular-nums">{cutoffs.christmas}</td>
                    <td className="px-5 py-4 tabular-nums">{cutoffs.newYear}</td>
                  </>
                ) : null}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Links to every regional page — crawlable paths into each one. */
export function RegionLinks({ exclude, className }: { exclude?: string; className?: string }) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-5", className)}>
      {locations
        .filter((location) => location.slug !== exclude)
        .map((location) => (
          <li key={location.slug}>
            <Link
              href={`/cameroon/${location.slug}`}
              className="group flex h-full flex-col rounded-3xl border border-border bg-card p-5 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-brand-500" aria-hidden />
                {location.region}
              </span>
              <span className="mt-2 font-display text-lg">Fabrics in {location.city}</span>
              <span className="mt-1 text-xs text-muted-foreground">
                {deliveryCopy[location.tier].label}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand-600 transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                View <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
