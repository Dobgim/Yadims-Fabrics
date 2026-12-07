"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gift, Sparkles, X } from "lucide-react";

import { siteConfig } from "@/config/site";
import { brand } from "@/data/images";
import { getFestiveSeason, newYearGreeting } from "@/lib/season";
import { luxeEase } from "@/lib/motion";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

const STORAGE_KEY = "yadims-welcome-seen";

/** Today's date in Yaoundé, so "once a day" means the shop's day. */
function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Douala" }).format(new Date());
}

/**
 * The welcome message a visitor sees when they first open the site — once a
 * day, not on every page.
 *
 * On a phone it is a card rising from the bottom that leaves the page visible
 * above it: Google demotes mobile pages whose pop-up covers the content a
 * visitor came from search to read. On larger screens it sits centred over a
 * dimmed page. Escape, the close button or the backdrop dismiss it.
 */
export function WelcomePopup() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    // A visitor who arrives on a fabric page wants that fabric — let them read.
    if (pathname.startsWith("/shop/")) return;
    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === today();
    } catch {
      // Storage blocked: show it, and simply cannot remember the dismissal.
    }
    if (seen) return;
    const id = window.setTimeout(() => setOpen(true), 1500);
    return () => window.clearTimeout(id);
    // Only on the first page of the visit, not on every navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = React.useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, today());
    } catch {
      /* nothing to remember with */
    }
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const season = getFestiveSeason();
  const newYear = newYearGreeting();
  const whatsappHref = whatsappLink(
    siteConfig.contact.whatsapp,
    newYear?.ahead
      ? `Hello YADIMS, I am on your website and would like to order fabric for Christmas and the New Year ${newYear.year}. Please send me photos and prices.`
      : "Hello YADIMS, I am on your website and would like to order fabric. Please send me photos and prices.",
  );

  return (
    <AnimatePresence>
      {open ? (
        <>
          {/* Dimmed page behind — large screens only */}
          <motion.div
            key="welcome-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 hidden bg-brand-900/55 backdrop-blur-sm md:block"
            aria-hidden
          />

          <div
            key="welcome-frame"
            className="pointer-events-none fixed inset-x-3 bottom-3 z-50 md:inset-0 md:flex md:items-center md:justify-center"
          >
          <motion.div
            key="welcome-card"
            role="dialog"
            aria-labelledby="welcome-title"
            aria-describedby="welcome-body"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.55, ease: luxeEase }}
            className="pointer-events-auto relative max-h-[calc(100svh-1.5rem)] overflow-y-auto rounded-4xl bg-brand-900 text-white shadow-2xl md:w-[30rem]"
          >
            {/* Gold sheen across the top */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.35),transparent_70%)]"
              aria-hidden
            />

            <button
              type="button"
              onClick={close}
              aria-label="Close welcome message"
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative px-6 pb-6 pt-7 text-center sm:px-8 sm:pb-8 sm:pt-9">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.mark}
                alt=""
                width={56}
                height={56}
                className="mx-auto h-14 w-14 rounded-full bg-white p-1 shadow-lift"
              />

              <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-gold-400">
                Bienvenue · Welcome
              </p>
              <h2 id="welcome-title" className="mt-2 font-display text-2xl leading-tight sm:text-3xl">
                Welcome to YADIMS Fabrics
              </h2>
              <p id="welcome-body" className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/75 sm:text-base">
                Where you find your desired fabric: lace, beaded lace, brocade, aso-ebi and bridal
                cloth, chosen by hand and delivered across Cameroon.
              </p>
              <p lang="fr" className="mt-1.5 text-xs italic text-white/55">
                Ici, vous trouvez le tissu de vos rêves.
              </p>

              {season ? (
                <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-gold-400/15 px-4 py-1.5 text-xs font-medium text-gold-300">
                  <Gift className="h-3.5 w-3.5" aria-hidden />
                  {season.beforeChristmas
                    ? "Christmas orders are open, order early"
                    : "New Year orders are open"}
                </p>
              ) : null}

              {/* New Year banner: big gold year, then the invitation */}
              {newYear ? (
                <div className="relative mx-auto mt-5 overflow-hidden rounded-3xl border border-gold-400/40 bg-gradient-to-br from-gold-400/20 via-gold-400/5 to-transparent px-5 py-4">
                  <Sparkles className="absolute left-3 top-3 h-4 w-4 text-gold-300" aria-hidden />
                  <Sparkles className="absolute bottom-3 right-3 h-3.5 w-3.5 text-gold-300/70" aria-hidden />
                  <p className="font-display text-5xl leading-none text-gold-300 [text-shadow:0_0_24px_rgba(245,215,122,0.45)] sm:text-6xl">
                    {newYear.year}
                  </p>
                  <p className="mt-2 font-display text-lg leading-snug text-white">
                    {newYear.title}
                  </p>
                  <p lang="fr" className="mt-1 text-xs italic text-white/60">
                    {newYear.titleFr}
                  </p>
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={close}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-white transition-transform duration-300 hover:scale-[1.02] active:scale-95"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
                </a>
                <Link
                  href="/shop"
                  onClick={close}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold-400 font-semibold text-brand-900 transition-transform duration-300 hover:scale-[1.02] active:scale-95"
                >
                  Browse our fabrics <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
          </div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
