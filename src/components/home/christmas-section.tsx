"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

import { siteConfig } from "@/config/site";
import { FESTIVE_OFFER, countdownTarget, dailyMessage, shopWeekday } from "@/lib/season";
import { cn, whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { SafeImage as Image } from "@/components/shared/safe-image";
import { brand } from "@/data/images";

/**
 * The Christmas feature: a photograph of a decorated tree and gifts, falling
 * snow, a live countdown and the message of the day.
 *
 * The photo is served through the image optimiser (WebP/AVIF, sized to the
 * screen), so it stays light on mobile data. Only rendered during the season (the
 * parent decides); the countdown and the weekday message are computed in the
 * browser, so they stay current on a cached page.
 */
export function ChristmasSection({
  initialWeekday,
  className,
}: {
  initialWeekday: number;
  className?: string;
}) {
  const [weekday, setWeekday] = React.useState(initialWeekday);
  const [now, setNow] = React.useState<number | null>(null);

  React.useEffect(() => {
    const tick = () => {
      setNow(Date.now());
      setWeekday(shopWeekday());
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const message = dailyMessage(weekday, true);
  const target = countdownTarget(now ? new Date(now) : undefined);
  const remaining = now === null ? null : Math.max(0, target.at - now);

  const units = [
    { label: "Days", fr: "Jours", value: remaining === null ? null : Math.floor(remaining / 86_400_000) },
    { label: "Hours", fr: "Heures", value: remaining === null ? null : Math.floor(remaining / 3_600_000) % 24 },
    { label: "Minutes", fr: "Min", value: remaining === null ? null : Math.floor(remaining / 60_000) % 60 },
    { label: "Seconds", fr: "Sec", value: remaining === null ? null : Math.floor(remaining / 1000) % 60 },
  ];

  const whatsappHref = whatsappLink(
    siteConfig.contact.whatsapp,
    `Hello YADIMS — I would like to order fabric for ${target.label}. Please send me your Christmas prices and photos.`,
  );

  return (
    <section
      aria-labelledby="christmas-title"
      className={cn(
        "relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_top,#0E6B43_0%,#063821_55%,#03190F_100%)] text-white",
        className,
      )}
    >
      <style>{`
        @keyframes yf-snow { 0% { transform: translate3d(0,-10vh,0); } 100% { transform: translate3d(var(--drift),110%,0); } }
        .yf-snow { animation: yf-snow linear infinite; }
        @media (prefers-reduced-motion: reduce) { .yf-snow { animation: none; } }
      `}</style>

      {/* Falling snow */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        {SNOW.map((flake, i) => (
          <span
            key={i}
            className="yf-snow absolute top-0 rounded-full bg-white"
            style={
              {
                left: flake.left,
                width: flake.size,
                height: flake.size,
                opacity: flake.opacity,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                "--drift": flake.drift,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="container grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
        {/* ---------------------------------------------- Copy */}
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-300">
            <Gift className="h-3.5 w-3.5" aria-hidden /> Christmas at YADIMS · Noël
          </p>

          <h2 id="christmas-title" className="mt-6 text-display-md text-white">
            {message.title}
          </h2>
          <p lang="fr" className="mt-2 font-display text-lg italic text-gold-300">
            {message.titleFr}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75 lg:mx-0">
            {message.body}
          </p>

          <p className="mx-auto mt-6 inline-block rounded-2xl bg-[#B3261E] px-5 py-3 text-sm font-semibold shadow-lift lg:mx-0">
            {FESTIVE_OFFER.text}
            <span lang="fr" className="block text-xs font-normal text-white/80">
              {FESTIVE_OFFER.textFr}
            </span>
          </p>

          {/* Countdown */}
          <div className="mt-9">
            <p className="text-xs uppercase tracking-[0.2em] text-white/60">
              Countdown to {target.label} · Compte à rebours {target.labelFr}
            </p>
            <div
              className="mx-auto mt-4 grid max-w-md grid-cols-4 gap-2 sm:gap-3 lg:mx-0"
              role="timer"
              aria-live="off"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl border border-white/15 bg-white/[0.07] px-1 py-3 text-center backdrop-blur"
                >
                  <span className="block font-display text-3xl tabular-nums text-gold-300 sm:text-4xl">
                    {unit.value === null ? "--" : String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block text-[0.65rem] uppercase tracking-wider text-white/60">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/shop"
              className="inline-flex h-13 min-h-[3.25rem] items-center gap-2 rounded-full bg-gold-400 px-7 font-semibold text-brand-900 shadow-lift transition-transform duration-300 hover:scale-[1.03] active:scale-95"
            >
              Shop with YADIMS Fabrics now <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[3.25rem] items-center gap-2 rounded-full bg-[#25D366] px-7 font-semibold text-white shadow-lift transition-transform duration-300 hover:scale-[1.03] active:scale-95"
            >
              <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
            </a>
          </div>
          <p className="mt-4 text-sm text-white/60">
            Shop at Tam-Tam, opposite Bali Hotel · Delivery to all 10 regions ·{" "}
            <Link href="/christmas" className="link-underline text-gold-300">
              Order-by dates
            </Link>
          </p>
        </div>

        {/* ---------------------------------------------- Tree & gifts */}
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          {/* Warm glow behind the photo */}
          <div
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(245,215,122,0.35),transparent_70%)]"
            aria-hidden
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-4xl shadow-2xl ring-1 ring-gold-400/50">
            <Image
              src={brand.christmasTree}
              alt="A decorated Christmas tree with red and gold baubles, fairy lights and wrapped gifts"
              fill
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover object-left"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-brand-900/50 via-transparent to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Fixed positions (not Math.random) so server and client markup match. */
const SNOW = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 2 + (i % 4),
  opacity: 0.35 + ((i * 13) % 50) / 100,
  duration: `${9 + ((i * 7) % 10)}s`,
  delay: `-${(i * 11) % 18}s`,
  drift: `${((i % 5) - 2) * 18}px`,
}));
