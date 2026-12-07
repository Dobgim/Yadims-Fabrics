"use client";

import * as React from "react";
import { MapPin } from "lucide-react";

import { siteConfig } from "@/config/site";
import { yaoundeQuartiers } from "@/data/locations";
import { cn, whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

const OTHER = "__other__";

/**
 * "Where in Yaoundé are you?" — one choice, then WhatsApp opens with the
 * quartier already written, so the shop can quote delivery without asking.
 * A native <select> on purpose: on a phone it opens the system picker, which
 * is the easiest control there is to use with a thumb.
 */
export function QuartierOrder({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const [quartier, setQuartier] = React.useState("");
  const [other, setOther] = React.useState("");

  const place = quartier === OTHER ? other.trim() : quartier;
  const where = place ? `${place}, Yaoundé` : "Yaoundé";
  const href = whatsappLink(
    siteConfig.contact.whatsapp,
    `Hello YADIMS — I am in ${where}. I would like to order fabric for delivery today. Please send me photos and prices.`,
  );

  const dark = tone === "dark";
  const field = cn(
    "h-12 w-full rounded-full border px-5 text-base outline-none transition-colors focus-visible:ring-2 focus-visible:ring-gold-400",
    dark
      ? "border-white/25 bg-white/10 text-white placeholder:text-white/50"
      : "border-border bg-background text-foreground",
  );

  return (
    <div
      className={cn(
        "rounded-4xl border p-6 sm:p-8",
        dark ? "border-white/15 bg-white/5" : "border-border bg-card shadow-lift",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-2 text-xs font-medium uppercase tracking-wider",
          dark ? "text-gold-400" : "text-brand-600",
        )}
      >
        <MapPin className="h-4 w-4" aria-hidden /> Same-day delivery in Yaoundé
      </p>
      <h2 className={cn("mt-3 font-display text-2xl", dark ? "text-white" : "text-foreground")}>
        Where in Yaoundé are you?
      </h2>
      <p lang="fr" className={cn("text-sm", dark ? "text-white/60" : "text-muted-foreground")}>
        Vous êtes dans quel quartier ? Livraison le jour même.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="quartier">
          Your quartier
        </label>
        <select
          id="quartier"
          value={quartier}
          onChange={(e) => setQuartier(e.target.value)}
          className={cn(field, "appearance-none sm:flex-1", dark && "[&>option]:text-black")}
        >
          <option value="">Choose your quartier…</option>
          {yaoundeQuartiers.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
          <option value={OTHER}>Another quartier…</option>
        </select>

        {quartier === OTHER ? (
          <>
            <label className="sr-only" htmlFor="quartier-other">
              Type your quartier
            </label>
            <input
              id="quartier-other"
              value={other}
              onChange={(e) => setOther(e.target.value)}
              placeholder="Type your quartier"
              className={cn(field, "sm:flex-1")}
            />
          </>
        ) : null}

        <a
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-base font-medium text-white shadow-lift transition-transform duration-300 hover:scale-[1.03] active:scale-95"
        >
          <WhatsAppIcon className="h-5 w-5" aria-hidden /> Order on WhatsApp
        </a>
      </div>

      <p className={cn("mt-4 text-xs", dark ? "text-white/50" : "text-muted-foreground")}>
        Or call {siteConfig.contact.phone} · Shop at Tam-Tam, opposite Bali Hotel
      </p>
    </div>
  );
}
