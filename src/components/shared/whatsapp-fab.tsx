"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";


import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { luxeEase } from "@/lib/motion";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

/**
 * The shop takes every order on WhatsApp, so this button is on screen from
 * the first second and opens WhatsApp in one tap. Just the round WhatsApp
 * logo, so it covers as little of the page as possible. (It used to wait for the
 * visitor to scroll and then need a second tap — many phone visitors never
 * scroll, so they never saw it.)
 */
export function WhatsAppFab() {
  const pathname = usePathname();

  // Pre-fill the message with what the visitor is looking at, so the shop
  // can answer without asking.
  const city = locations.find((l) => pathname === `/cameroon/${l.slug}`);
  const message = pathname.startsWith("/shop/")
    ? `Hello YADIMS — I would like to order this fabric: ${siteConfig.url}${pathname}`
    : city
      ? `Hello YADIMS — I am in ${city.city}. I would like to order fabric. Please send me photos and prices.`
      : "Hello YADIMS — I would like to order fabric. Please send me photos and prices.";

  return (
    <motion.a
      href={whatsappLink(siteConfig.contact.whatsapp, message)}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Order on WhatsApp"
      title="Order on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.8, ease: luxeEase }}
      className="group fixed bottom-5 right-4 z-40 flex items-center sm:bottom-8 sm:right-8"
    >
      {/* Label slides out on hover (mouse only) — the round logo alone takes no room */}
      <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-900 opacity-0 shadow-lift transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Order on WhatsApp
      </span>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
        <WhatsAppIcon className="h-8 w-8" />
      </span>
    </motion.a>
  );
}
