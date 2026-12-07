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
 * the first second and opens WhatsApp in one tap. (It used to wait for the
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
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.8, ease: luxeEase }}
      className="fixed bottom-5 right-4 z-40 flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] pl-4 pr-5 text-white shadow-lift transition-transform duration-300 hover:scale-105 active:scale-95 sm:bottom-8 sm:right-8"
    >
      <span className="relative grid h-7 w-7 place-items-center">
        <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" aria-hidden />
        <WhatsAppIcon className="h-6 w-6" aria-hidden />
      </span>
      <span className="text-sm font-semibold">Order on WhatsApp</span>
    </motion.a>
  );
}
