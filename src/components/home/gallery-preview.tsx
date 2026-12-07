import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";

import { siteConfig } from "@/config/site";
import type { ShowcaseItem } from "@/lib/queries/showcase";
import { SafeImage as Image } from "@/components/shared/safe-image";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";

/** A grid of the shop's own photos, each linking to the fabric it shows. */
export function GalleryPreview({ items, total }: { items: ShowcaseItem[]; total: number }) {
  if (!items.length) return null;

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery · Galerie"
          title="Our fabrics, photographed as they are"
          description="Tap any photo to see the fabric and order it on WhatsApp."
          action={
            <Button asChild variant="outline">
              <Link href="/gallery">
                See all {total} photos <ArrowRight />
              </Link>
            </Button>
          }
          className="mb-12"
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href ?? "/gallery"}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-muted"
              >
                <Image
                  src={item.image_url}
                  alt={item.caption ?? item.title}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw"
                  className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.06]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-900/85 to-transparent p-3 pt-10 text-sm font-medium text-white">
                  {item.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Follow-us strip. Instagram does not allow a feed to be pulled without an
 * access token from the account owner, so this links to the profile rather
 * than copying posts.
 */
export function InstagramStrip() {
  const handle = siteConfig.social.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "");
  return (
    <section className="bg-secondary/50 py-14">
      <div className="container flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="eyebrow">New arrivals first on Instagram</p>
          <h2 className="mt-3 text-display-sm">Follow @{handle}</h2>
          <p className="mt-2 max-w-xl text-muted-foreground">
            New bolts, finished outfits and Christmas styles — posted as they land in the shop.
          </p>
        </div>
        <a
          href={siteConfig.social.instagram}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-[3.25rem] shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-7 font-semibold text-white shadow-lift transition-transform duration-300 hover:scale-[1.03]"
        >
          <Instagram className="h-5 w-5" aria-hidden /> Follow on Instagram
        </a>
      </div>
    </section>
  );
}
