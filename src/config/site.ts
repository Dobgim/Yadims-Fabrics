import { publicEnv } from "@/lib/env";

export const siteConfig = {
  name: "YADIMS Fabrics & Seams",
  shortName: "YADIMS",
  tagline: "The Art of Fine Fabrics",
  description:
    "YADIMS Fabrics & Seams is a family-owned house of fine textiles: luxury lace, bridal silks, traditional weaves and premium evening fabrics, sourced with care and sold by the yard.",
  url: publicEnv.NEXT_PUBLIC_SITE_URL,
  locale: "en_GB",
  currency: "XAF",
  contact: {
    email: "hello@yadimsfabrics.com",
    salesEmail: "orders@yadimsfabrics.com",
    phone: "+237 677 69 39 01",
    phoneHref: "tel:+237677693901",
    whatsapp: publicEnv.NEXT_PUBLIC_WHATSAPP_NUMBER,
    address: {
      line1: "Tam-Tam, Opposite Bali Hotel",
      line2: "Yaoundé, Centre",
      country: "Cameroon",
      city: "Yaoundé",
      region: "Centre",
    },
    mapQuery: "Bali Hotel, Tam-Tam, Yaounde, Cameroon",
    hours: [
      { day: "Monday to Friday", time: "8:00 to 18:30" },
      { day: "Saturday", time: "8:00 to 19:00" },
      { day: "Sunday", time: "Closed" },
    ],
    /**
     * The same hours in machine form, for the live "Open now" badge. Days are
     * JavaScript weekdays (0 = Sunday); times are shop-local 24-hour clock.
     * Keep in step with `hours` above.
     */
    timeZone: "Africa/Douala",
    schedule: [
      { days: [1, 2, 3, 4, 5], open: "08:00", close: "18:30" },
      { days: [6], open: "08:00", close: "19:00" },
    ],
  },
  social: {
    instagram: "https://instagram.com/yadimsfabrics",
    facebook: "https://facebook.com/yadimsfabrics",
    tiktok: "https://tiktok.com/@yadimsfabrics",
  },
} as const;

export const mainNav = [
  { title: "Shop", href: "/shop" },
  { title: "Christmas", href: "/christmas" },
  { title: "Gallery", href: "/gallery" },
  { title: "Pre-Order", href: "/preorder" },
  { title: "Services", href: "/services" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  shop: [
    { title: "All Fabrics", href: "/shop" },
    { title: "Christmas Fabrics", href: "/christmas" },
    { title: "Pre-Order", href: "/preorder" },
    { title: "Wishlist", href: "/wishlist" },
  ],
  house: [
    { title: "Our Story", href: "/about" },
    { title: "Services", href: "/services" },
    { title: "Delivery Across Cameroon", href: "/cameroon" },
    { title: "Fabric Guide", href: "/guides" },
    { title: "Contact", href: "/contact" },
  ],
  care: [
    { title: "FAQs", href: "/faqs" },
    { title: "Shipping Policy", href: "/shipping-policy" },
    { title: "Return Policy", href: "/return-policy" },
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms & Conditions", href: "/terms" },
  ],
} as const;

/**
 * Dashboard navigation.
 *
 * Deliberately short. This shop is run by one person whose job here is to put
 * fabric on the website, so Fabrics comes first and `/admin` opens on it.
 * There is no Orders screen: the shop sells by enquiry over WhatsApp, so
 * orders never pass through the site. Messages stays — the contact form lands
 * there.
 */
export const adminNav = [
  { title: "Fabrics", href: "/admin/products", icon: "Package" },
  { title: "Categories", href: "/admin/categories", icon: "Tags" },
  { title: "Collections", href: "/admin/collections", icon: "Layers" },
  { title: "Gallery", href: "/admin/gallery", icon: "Images" },
  { title: "Messages", href: "/admin/messages", icon: "MessageSquare" },
] as const;
