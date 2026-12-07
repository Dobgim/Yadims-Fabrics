import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Banknote, Check, MapPin, Phone, Truck } from "lucide-react";

import { siteConfig } from "@/config/site";
import {
  deliveryCopy,
  getLocation,
  locationFaqs,
  locations,
  yaoundeQuartiers,
} from "@/data/locations";
import { getFeaturedProducts, getNewArrivals } from "@/lib/queries/products";
import { pageMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactBanner } from "@/components/shared/contact-banner";
import { ProductGrid } from "@/components/shop/product-grid";
import { FaqJsonLd, LocationServiceJsonLd } from "@/components/seo/json-ld";
import {
  FestiveBanner,
  RegionLinks,
  locationWhatsappHref,
} from "@/components/locations/location-blocks";
import { QuartierOrder } from "@/components/locations/quartier-order";
import { SafeImage as Image } from "@/components/shared/safe-image";
import { getPagePhotos } from "@/lib/queries/showcase";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((location) => ({ city: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) return { title: "Not found" };

  const base = pageMetadata({
    title: location.title,
    description: location.description,
    path: `/cameroon/${location.slug}`,
  });

  return {
    ...base,
    keywords: [
      `fabric shop ${location.city}`,
      `fabric store ${location.cityAscii}`,
      `lace fabric ${location.city}`,
      `wedding fabric ${location.city}`,
      `aso-ebi ${location.city}`,
      `brocade ${location.city}`,
      `tissu ${location.city}`,
      `magasin de tissus ${location.city}`,
      `dentelle ${location.city}`,
      `tissu de mariage ${location.city}`,
      ...location.towns.flatMap((town) => [`fabric ${town}`, `tissu ${town}`]),
      ...(location.slug === "yaounde"
        ? yaoundeQuartiers.flatMap((q) => [`tissu ${q}`, `fabric ${q} Yaoundé`])
        : []),
    ],
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) notFound();

  const delivery = deliveryCopy[location.tier];
  const faqs = locationFaqs(location);
  const isHome = location.tier === "same-day";

  const [featured, newArrivals, [stepsPhoto]] = await Promise.all([
    getFeaturedProducts(8),
    getNewArrivals(8),
    getPagePhotos(`city-${location.slug}`, 1),
  ]);
  // Featured first, then new arrivals, without repeats.
  const seen = new Set<string>();
  const products = [...featured, ...newArrivals]
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
    .slice(0, 8);

  const steps = [
    {
      title: "Send us a message",
      body: `Tell us you are in ${location.city}, what you are making and for how many people. A photo of the style helps.`,
    },
    {
      title: "See the real fabric",
      body: "We send close-up photos and a short video of the actual bolt, with the price and the length you need.",
    },
    {
      title: "Confirm and pay",
      body: delivery.cashOnDelivery
        ? "Pay cash when it arrives, or by Mobile Money or bank transfer."
        : "Pay by MTN MoMo, Orange Money or bank transfer once everything is agreed.",
    },
    {
      title: isHome ? "Collect or receive it today" : `Receive it in ${location.city}`,
      body: delivery.detail,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow={`${location.region} Region · ${location.regionFr}`}
        title={isHome ? `Fabric shop in ${location.city}` : `Fabrics delivered to ${location.city}`}
        description={location.intro}
        breadcrumbs={[
          { name: "Delivery across Cameroon", href: "/cameroon" },
          { name: location.city, href: `/cameroon/${location.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="luxe" size="lg" className="bg-[#25D366] text-white hover:bg-[#1EBE5A]">
            <a href={locationWhatsappHref(location)} target="_blank" rel="noreferrer noopener">
              <WhatsAppIcon /> Order on WhatsApp
            </a>
          </Button>
          <Button asChild variant="glass" size="lg">
            <a href={siteConfig.contact.phoneHref}>
              <Phone /> {siteConfig.contact.phone}
            </a>
          </Button>
        </div>
      </PageHeader>

      <FestiveBanner location={location} />

      {isHome ? (
        <section className="pt-12 md:pt-16">
          <div className="container max-w-3xl">
            <QuartierOrder />
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ At a glance */}
      <section className="section">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-4xl border border-border bg-card p-7">
              <Truck className="h-6 w-6 text-brand-500" aria-hidden />
              <h2 className="mt-4 font-display text-xl">{delivery.label}</h2>
              <p lang="fr" className="text-xs uppercase tracking-wider text-muted-foreground">
                {delivery.labelFr}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {delivery.detail} Any delivery charge is confirmed before you pay.
              </p>
            </div>
            <div className="rounded-4xl border border-border bg-card p-7">
              <Banknote className="h-6 w-6 text-brand-500" aria-hidden />
              <h2 className="mt-4 font-display text-xl">How to pay</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {delivery.cashOnDelivery ? (
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                    Cash on delivery
                  </li>
                ) : null}
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  MTN MoMo &amp; Orange Money
                </li>
                <li className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  Bank transfer
                </li>
              </ul>
            </div>
            <div className="rounded-4xl border border-border bg-card p-7">
              <MapPin className="h-6 w-6 text-brand-500" aria-hidden />
              <h2 className="mt-4 font-display text-xl">Towns we deliver to</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {location.city}, {location.towns.join(", ")} and every other town in the{" "}
                {location.region} region.
              </p>
            </div>
          </div>

          {isHome ? (
            <div className="mt-14">
              <h2 className="text-display-sm">Same-day delivery to every quartier of Yaoundé</h2>
              <p lang="fr" className="mt-2 text-muted-foreground">
                Livraison de tissus le jour même dans tous les quartiers de Yaoundé.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {yaoundeQuartiers.map((q) => (
                  <li
                    key={q}
                    className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground"
                  >
                    {q}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                Not listed? We deliver to every part of Yaoundé, just tell us where you are on
                WhatsApp. Nearby towns such as Soa, Mfou and Obala are covered too; we confirm the
                delivery day when you order.
              </p>
            </div>
          ) : null}

          {location.note ? (
            <p className="mt-6 rounded-3xl bg-secondary/60 px-6 py-4 text-sm text-muted-foreground">
              {location.note}
            </p>
          ) : null}

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-display-sm">
                Lace, bridal &amp; aso-ebi fabric for {location.city}
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Luxury lace, beaded bridal lace, French and sequin lace, brocade and matched
                aso-ebi cloth, the same bolts we sell over the counter in Yaoundé, photographed
                honestly and sent to {location.city}. What customers in the {location.region}{" "}
                most often buy for: {location.occasions.charAt(0).toLowerCase()}
                {location.occasions.slice(1)}
              </p>
            </div>
            <div lang="fr">
              <h2 className="text-display-sm">Tissus à {location.city}</h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">{location.introFr}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Fabrics */}
      {products.length ? (
        <section className="section bg-secondary/50">
          <div className="container">
            <SectionHeading
              eyebrow="In stock now"
              title={`Fabrics we can send to ${location.city}`}
              description="Tap any fabric to see it close up, then order it on WhatsApp."
              action={
                <Button asChild variant="outline">
                  <Link href="/shop">
                    All fabrics <ArrowRight />
                  </Link>
                </Button>
              }
              className="mb-14"
            />
            <ProductGrid products={products} columns={4} />
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ How to order */}
      <section className="section relative isolate overflow-hidden">
        <Image src={stepsPhoto} alt="" fill sizes="100vw" aria-hidden className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-brand-900/80" aria-hidden />
        <div className="container">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="eyebrow text-gold-400">Simple</p>
            <h2 className="mt-4 text-display-sm text-white md:text-display-md">
              How to order from {location.city}
            </h2>
            <span className="rule-gold mx-auto mt-6 block" aria-hidden />
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-4xl border border-border bg-card p-7">
                <span className="font-display text-3xl text-brand-500 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------ FAQ */}
      <section className="section bg-secondary/50">
        <div className="container max-w-3xl">
          <SectionHeading
            eyebrow="Questions"
            title={`Buying fabric in ${location.city}`}
            className="mb-10"
          />
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ------------------------------------------------ Other regions */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="All ten regions"
            title="We deliver across Cameroon"
            className="mb-12"
          />
          <RegionLinks exclude={location.slug} />
        </div>
      </section>

      <ContactBanner />

      <FaqJsonLd items={faqs} />
      <LocationServiceJsonLd location={location} />
    </>
  );
}
