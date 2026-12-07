"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

import { siteConfig } from "@/config/site";
import { storeStats } from "@/data/company";
import { brand, shopPhotos } from "@/data/images";
import { SilkBackdrop } from "@/components/home/silk-backdrop";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/utils";
import { prefersLightMedia } from "@/lib/connection";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/**
 * Stacked layers, painted back to front:
 *
 *   1. the vector drape  — 4KB, guarantees the hero is never a flat colour
 *   2. live silk         — WebGL satin folds, moving from the first paint
 *   3. gown film         — the looping background video, once it can play
 *   4. shop photography  — the owner's own shelves, once supplied
 *
 * Each is optional above the first, so the hero looks finished at every stage.
 */
const BACKDROP = brand.backdrop;
const PHOTO = shopPhotos.laceShelves;
const VIDEO = brand.heroVideo;
const POSTER = brand.heroPoster;

/**
 * The entrance is CSS-driven (see `globals.css`) rather than JavaScript-driven.
 * A JS entrance writes `opacity: 0` into the server HTML, so a script that
 * fails to load leaves the hero permanently blank. Framer Motion is used here
 * only for scroll parallax, which degrades to "no parallax" if JS never runs.
 */
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

/**
 * Splits a line into per-letter spans for the `.hero-char` entrance. Words
 * stay unbroken (`whitespace-nowrap`) so a narrow screen never wraps mid-word.
 */
function SplitLetters({ text, start, step = 0.04 }: { text: string; start: number; step?: number }) {
  const words = text.split(" ");
  let index = 0;
  return (
    <span aria-hidden className="[perspective:600px]">
      {words.map((word, w) => (
        <React.Fragment key={`${word}-${w}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char) => {
              const i = index++;
              return (
                <span key={i} className="hero-char" style={delay(start + i * step)}>
                  {char}
                </span>
              );
            })}
          </span>
          {w < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

/*
 * Gold dust. Fixed positions rather than Math.random(), so the server and
 * client render the same markup.
 */
const DUST = [
  { left: "6%", bottom: "4%", size: 5, duration: "14s", delay: "0s", drift: "18px" },
  { left: "14%", bottom: "18%", size: 4, duration: "18s", delay: "4s", drift: "-12px" },
  { left: "23%", bottom: "8%", size: 6, duration: "16s", delay: "8s", drift: "26px" },
  { left: "34%", bottom: "2%", size: 4, duration: "20s", delay: "2s", drift: "-20px" },
  { left: "45%", bottom: "12%", size: 5, duration: "15s", delay: "10s", drift: "14px" },
  { left: "57%", bottom: "6%", size: 4, duration: "19s", delay: "6s", drift: "-16px" },
  { left: "66%", bottom: "16%", size: 6, duration: "17s", delay: "1s", drift: "22px" },
  { left: "76%", bottom: "3%", size: 4, duration: "21s", delay: "9s", drift: "-24px" },
  { left: "86%", bottom: "10%", size: 5, duration: "16s", delay: "5s", drift: "12px" },
  { left: "94%", bottom: "20%", size: 4, duration: "18s", delay: "12s", drift: "-10px" },
];

const noopSubscribe = () => () => {};

/** Tracks whether the screen is at least tablet width (matches Tailwind `md`). */
const WIDE_QUERY = "(min-width: 768px)";
function subscribeWide(callback: () => void) {
  const media = window.matchMedia(WIDE_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [photoLoaded, setPhotoLoaded] = React.useState(false);
  const [videoReady, setVideoReady] = React.useState(false);
  // The film is only mounted after hydration, and never on data-saver or slow
  // connections — the drape and live silk beneath already look finished.
  // Phones are portrait and the film is landscape: as a full-screen
  // background it would be cropped to a sliver. On phones it plays whole, in
  // a frame above the headline; on wider screens it fills the background.
  const wide = React.useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => true,
  );
  const allowVideo = React.useSyncExternalStore(
    noopSubscribe,
    () => !prefersLightMedia(),
    () => false,
  );

  const bgY = useTransform(scrollYProgress, [0, 0.4], ["0%", reduceMotion ? "0%" : "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.4], [1, reduceMotion ? 1 : 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 0.32], ["0%", reduceMotion ? "0%" : "-18%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.28], [1, reduceMotion ? 1 : 0]);

  // A soft gold light that trails the mouse. Touch input is ignored: on a
  // phone it would only jump to wherever the thumb last landed.
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(40);
  const glowX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const glowY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(38rem circle at ${glowX}% ${glowY}%, rgba(212,175,55,0.24), transparent 65%)`;

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[min(100svh,54rem)] items-center justify-center overflow-hidden bg-brand-900 text-white"
    >
      {/* ------------------------------------------------- Backdrop */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-20">
        {/* 1 — vector drape, paints instantly from CSS */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BACKDROP})` }}
          aria-hidden
        />

        {/*
          Green wash over the vector drape. Multiply keeps the drawn folds
          reading through it instead of flattening them.
        */}
        <div className="absolute inset-0 bg-brand-600 mix-blend-multiply" aria-hidden />

        {/* 2 — live silk; transparent until WebGL draws its first frame */}
        <SilkBackdrop className="absolute inset-0 h-full w-full" />

        {/*
          3, the gown film. The live silk beneath covers its loading time.
          Skipped under reduced motion, where the live silk holds a still frame.
        */}
        {!reduceMotion && allowVideo && wide ? (
          <video
            src={VIDEO}
            poster={POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-luxe ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : null}

        {/*
          Light green tint over the film: enough to bed it into the brand
          without dimming it. The copy's own text shadow does the rest of the
          legibility work. Fades in with the film.
        */}
        <div
          className={`absolute inset-0 bg-brand-900/30 transition-opacity duration-[1600ms] ease-luxe ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden
        />

        {/*
          4, the owner's own shelves, if supplied. A plain <img>: routing a
          not-yet-uploaded file through the optimiser answers 400 and fills the
          console with noise, whereas a native <img> fails silently.
        */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PHOTO}
          alt=""
          aria-hidden
          onLoad={() => setPhotoLoaded(true)}
          onError={() => setPhotoLoaded(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-luxe ${
            photoLoaded ? "opacity-45" : "opacity-0"
          }`}
        />

      </motion.div>

      {/*
        Scrims. Lighter than they would otherwise need to be, because the
        multiply layer above already carries the colour, these only buy
        contrast for the copy, so the folds stay legible behind it.
      */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-900/40 via-transparent to-brand-900/60"
        aria-hidden
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(4,35,21,0.08)_20%,rgba(4,35,21,0.55)_100%)]"
        aria-hidden
      />

      {/* Pointer-following glow */}
      <motion.div
        style={{ backgroundImage: glow }}
        className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
        aria-hidden
      />

      {/* Rising gold dust */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {DUST.map((speck) => (
          <span
            key={speck.left}
            className="gold-dust absolute rounded-full bg-gold-200 shadow-[0_0_12px_3px_rgba(222,194,96,0.7)]"
            style={
              {
                left: speck.left,
                bottom: speck.bottom,
                width: speck.size,
                height: speck.size,
                animationDuration: speck.duration,
                animationDelay: speck.delay,
                "--dust-x": speck.drift,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Slow drifting gold threads, purely atmospheric */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        {[
          { top: "18%", duration: "19s", delay: "0s" },
          { top: "46%", duration: "25s", delay: "3s" },
          { top: "74%", duration: "22s", delay: "6s" },
        ].map((thread) => (
          <span
            key={thread.top}
            style={{
              top: thread.top,
              animationDuration: thread.duration,
              animationDelay: thread.delay,
            }}
            className="thread-drift absolute left-0 h-0.5 w-[45%] bg-gradient-to-r from-transparent via-gold-300 to-transparent"
          />
        ))}
      </div>

      {/* -------------------------------------------------- Content */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="container flex flex-col items-center pb-24 pt-8 text-center [text-shadow:0_2px_24px_rgba(0,0,0,0.5)] md:py-32"
      >
        {/* Phones: the whole film, uncropped, in a frame */}
        {!wide ? (
          <div className="hero-rise mb-10 w-full overflow-hidden rounded-3xl shadow-2xl ring-1 ring-gold-400/40 md:hidden">
            {!reduceMotion && allowVideo ? (
              <video
                src={VIDEO}
                poster={POSTER}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden
                className="block aspect-video w-full bg-brand-900 object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={POSTER} alt="" aria-hidden className="block aspect-video w-full object-cover" />
            )}
          </div>
        ) : null}
        <p className="hero-rise flex items-center gap-4 text-eyebrow font-medium uppercase text-gold-400">
          <span className="h-px w-8 bg-gold-400/70 sm:w-12" aria-hidden />
          Luxury Lace &amp; Bridal Fabrics · Yaoundé
          <span className="h-px w-8 bg-gold-400/70 sm:w-12" aria-hidden />
        </p>

        <h1 className="mt-8 text-display-xl text-white">
          <span className="sr-only">The Art of Fine Fabrics</span>
          <span className="block" aria-hidden>
            <SplitLetters text="The Art of" start={0.1} />
          </span>
          {/* Whole-line entrance here: per-letter spans would break the shimmer's text clip */}
          <span className="hero-line block italic" style={delay(0.5)} aria-hidden>
            <span className="text-shimmer pr-[0.08em]">Fine Fabrics</span>
          </span>
        </h1>

        {/* Gold rule draws outward from the centre */}
        <span
          className="hero-rule mt-10 block h-px w-32 origin-center bg-gradient-to-r from-transparent via-gold-400 to-transparent"
          style={delay(0.75)}
          aria-hidden
        />

        <p
          className="hero-rise mt-9 max-w-2xl text-balance text-lg leading-relaxed text-white/75"
          style={delay(0.82)}
        >
          Beaded lace, bridal lace, brocade and aso-ebi wedding fabrics, sourced directly from the
          mills and artisan houses that make them, and sold in Yaoundé, Cameroon by someone who has
          sewn with every one. Same-day delivery anywhere in Yaoundé, Bastos, Mendong,
          Biyem-Assi, Odza and every quartier, and to all ten regions of Cameroon.
        </p>

        <div
          className="hero-rise mt-12 flex flex-wrap items-center justify-center gap-4"
          style={delay(0.96)}
        >
          {/* The shop sells over WhatsApp, so that is the first thing offered. */}
          <Button asChild size="lg" variant="gold">
            <a
              href={whatsappLink(
                siteConfig.contact.whatsapp,
                "Hello YADIMS, I would like to order fabric. Please send me photos and prices.",
              )}
              target="_blank"
              rel="noreferrer noopener"
            >
              <WhatsAppIcon /> Order on WhatsApp
            </a>
          </Button>
          <Button asChild size="lg" variant="glass">
            <Link href="/shop">
              See the fabrics <ArrowRight />
            </Link>
          </Button>
        </div>

        {/* Stats cascade in last */}
        <dl className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-x-8 gap-y-9 border-t border-white/15 pt-10 sm:grid-cols-4">
          {storeStats.map((stat, i) => (
            <div key={stat.label} className="hero-rise" style={delay(1.1 + i * 0.11)}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-3xl text-gold-300 md:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-xs uppercase tracking-[0.16em] text-white/55">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* --------------------------------------------- Scroll cue */}
      <motion.div style={{ opacity: copyOpacity }} className="absolute inset-x-0 bottom-7">
        <div className="hero-rise flex flex-col items-center gap-3" style={delay(1.7)}>
          <span className="text-[0.6rem] uppercase tracking-[0.24em] text-white/40">
            {siteConfig.contact.address.line1}
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce text-gold-400/70" aria-hidden />
        </div>
      </motion.div>
    </section>
  );
}
