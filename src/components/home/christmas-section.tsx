"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";

import { siteConfig } from "@/config/site";
import { FESTIVE_OFFER, countdownTarget, dailyMessage, shopWeekday } from "@/lib/season";
import { cn, whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/**
 * The Christmas feature: a drawn tree with twinkling lights, gifts beneath
 * it, falling snow, a live countdown and the message of the day.
 *
 * Everything is inline SVG and CSS — no image downloads — so it paints
 * instantly on a slow phone connection. Only rendered during the season (the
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
        @keyframes yf-twinkle { 0%,100% { opacity: .35; } 50% { opacity: 1; } }
        @keyframes yf-star { 0%,100% { transform: scale(1); filter: drop-shadow(0 0 6px #F5D77A); } 50% { transform: scale(1.12); filter: drop-shadow(0 0 16px #F5D77A); } }
        @keyframes yf-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        .yf-snow { animation: yf-snow linear infinite; }
        .yf-light { animation: yf-twinkle 1.8s ease-in-out infinite; }
        .yf-star { transform-box: fill-box; transform-origin: center; animation: yf-star 2.4s ease-in-out infinite; }
        .yf-gift { transform-box: fill-box; animation: yf-bob 3s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .yf-snow, .yf-light, .yf-star, .yf-gift { animation: none; } }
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
        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <ChristmasTree />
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

const LIGHTS = [
  [150, 92, "#F5D77A"], [128, 118, "#E53935"], [176, 124, "#FFFFFF"],
  [112, 160, "#F5D77A"], [150, 152, "#E53935"], [192, 166, "#F5D77A"],
  [96, 206, "#FFFFFF"], [134, 198, "#F5D77A"], [172, 210, "#E53935"], [210, 200, "#FFFFFF"],
  [82, 252, "#E53935"], [118, 246, "#F5D77A"], [158, 256, "#FFFFFF"], [198, 248, "#F5D77A"], [226, 258, "#E53935"],
] as const;

function ChristmasTree() {
  return (
    <svg viewBox="0 0 300 380" className="h-auto w-full" role="img" aria-label="A Christmas tree with gifts">
      <defs>
        <linearGradient id="yf-tree" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2FA36B" />
          <stop offset="1" stopColor="#0B5A36" />
        </linearGradient>
        <linearGradient id="yf-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F8E08E" />
          <stop offset="1" stopColor="#C9A227" />
        </linearGradient>
        <radialGradient id="yf-glow">
          <stop offset="0" stopColor="#F5D77A" stopOpacity="0.45" />
          <stop offset="1" stopColor="#F5D77A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Glow behind the tree */}
      <circle cx="150" cy="170" r="150" fill="url(#yf-glow)" />

      {/* Trunk */}
      <rect x="136" y="286" width="28" height="34" rx="4" fill="#6B3F1D" />

      {/* Three tiers */}
      <path d="M150 52 L222 150 L190 150 L246 222 L208 222 L270 296 L30 296 L92 222 L54 222 L110 150 L78 150 Z" fill="url(#yf-tree)" />
      <path d="M150 52 L222 150 L190 150 L246 222 L208 222 L270 296 L150 296 Z" fill="#000" opacity="0.12" />

      {/* Gold garlands */}
      <path d="M100 140 Q150 165 205 135" stroke="url(#yf-gold)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M78 212 Q150 245 230 205" stroke="url(#yf-gold)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M52 285 Q150 318 252 280" stroke="url(#yf-gold)" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Twinkling lights */}
      {LIGHTS.map(([cx, cy, fill], i) => (
        <circle
          key={i}
          className="yf-light"
          cx={cx}
          cy={cy}
          r={5}
          fill={fill}
          style={{ animationDelay: `${(i * 0.37) % 1.8}s` }}
        />
      ))}

      {/* Star */}
      <path
        className="yf-star"
        d="M150 18 L158 40 L182 40 L163 54 L170 77 L150 63 L130 77 L137 54 L118 40 L142 40 Z"
        fill="url(#yf-gold)"
      />

      {/* Gifts */}
      <g className="yf-gift">
        <rect x="40" y="300" width="70" height="58" rx="4" fill="#B3261E" />
        <rect x="69" y="300" width="12" height="58" fill="url(#yf-gold)" />
        <rect x="40" y="322" width="70" height="10" fill="url(#yf-gold)" />
        <path d="M75 300 C60 282 50 296 75 300 C100 296 90 282 75 300" fill="none" stroke="url(#yf-gold)" strokeWidth="4" />
      </g>
      <g className="yf-gift" style={{ animationDelay: "0.8s" }}>
        <rect x="190" y="312" width="68" height="46" rx="4" fill="#F5F1E6" />
        <rect x="218" y="312" width="11" height="46" fill="#0E6B43" />
        <rect x="190" y="330" width="68" height="9" fill="#0E6B43" />
        <path d="M224 312 C210 296 200 308 224 312 C248 308 238 296 224 312" fill="none" stroke="#0E6B43" strokeWidth="4" />
      </g>
      <g className="yf-gift" style={{ animationDelay: "1.6s" }}>
        <rect x="118" y="322" width="62" height="36" rx="4" fill="url(#yf-gold)" />
        <rect x="143" y="322" width="11" height="36" fill="#B3261E" />
        <path d="M148 322 C136 308 128 318 148 322 C168 318 160 308 148 322" fill="none" stroke="#B3261E" strokeWidth="4" />
      </g>

      {/* Ground */}
      <ellipse cx="150" cy="362" rx="140" ry="10" fill="#FFFFFF" opacity="0.12" />
    </svg>
  );
}
