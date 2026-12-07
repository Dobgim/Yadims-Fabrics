import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import * as Icons from "lucide-react";

import { pageMetadata } from "@/lib/seo";
import { services, whyChooseUs } from "@/data/company";
import { siteConfig } from "@/config/site";
import { cn, whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { WhyChooseUs } from "@/components/shared/why-choose-us";
import { ContactBanner } from "@/components/shared/contact-banner";
import { PhotoPanel } from "@/components/shared/photo-panel";
import { SafeImage as Image } from "@/components/shared/safe-image";
import { getPagePhotos } from "@/lib/queries/showcase";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

export const metadata: Metadata = pageMetadata({
  title: "Wholesale Fabric, Aso-Ebi & Bridal Fabric Services",
  description:
    "Fabric sales, wholesale fabric supply, aso-ebi and bulk wedding orders, fashion consultation and special sourcing from YADIMS Fabrics in Yaoundé, Cameroon.",
  path: "/services",
});

function ServiceIcon({ name }: { name: string }) {
  const Component = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Sparkles;
  return <Component className="h-5 w-5" aria-hidden />;
}

export const revalidate = 300;

export default async function ServicesPage() {
  // One real fabric photo per service, plus one for the closing section.
  const photos = await getPagePhotos("services", services.length + 1);

  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Services"
        description="Six ways we work with customers, from a single yard cut over the counter to a five-hundred-metre uniform contract. All of them start with the same conversation about what the cloth has to do."
        breadcrumbs={[{ name: "Services", href: "/services" }]}
      />

      {/* Overview cards */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="At a glance"
            title="Six services, one counter"
            description="Nothing here carries a hidden fee. Where a service costs something, the price is stated and it is credited against your order."
            className="mb-14"
          />

          {/*
            Each card pairs its photograph with the copy: image on the left,
            text on the right, so the eye can scan either column on its own.
          */}
          <div className="grid gap-5 lg:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 2) * 0.07}>
                {/*
                  Stacked below `sm`, a 38% image column beside text is far
                  too narrow on a phone for either half to be legible.
                */}
                <a
                  href={`#${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-4xl border border-border/70 bg-card transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-brand-900">
                    <Image
                      src={photos[i]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 45vw, 92vw"
                      aria-hidden
                      className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-900/50 to-transparent" aria-hidden />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-800/60 dark:text-brand-200">
                      <ServiceIcon name={service.icon} />
                    </span>

                    <h3 className="mt-5 font-display text-xl leading-snug">{service.title}</h3>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-2 text-sm text-brand-600 transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                      Read more <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed alternating sections */}
      <section className="border-t border-border">
        {services.map((service, i) => (
          <div
            key={service.slug}
            id={service.slug}
            className={cn("scroll-mt-24 py-20 md:py-28", i % 2 === 1 && "bg-secondary/50")}
          >
            <div className="container">
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <PhotoPanel
                  src={photos[i]}
                  className={cn("w-full", i % 2 === 1 && "lg:order-2")}
                  aspect="aspect-[16/11] lg:aspect-[4/5]"
                />
                <Reveal preset="up">
                  <p className="eyebrow">Service {String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-4 text-display-sm">{service.title}</h2>
                  <span className="rule-gold mt-6 block" aria-hidden />
                  <p className="mt-6 text-[1.0625rem] leading-relaxed text-muted-foreground">
                    {service.detail}
                  </p>

                  <ul className="mt-8 space-y-3">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                        <span className="text-muted-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap gap-3">
                    <Button asChild variant="luxe">
                      <a
                        href={whatsappLink(
                          siteConfig.contact.whatsapp,
                          `Hello YADIMS, I would like to ask about ${service.title}.`,
                        )}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        <WhatsAppIcon /> Enquire
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/contact">
                        Book a visit <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Photo band: the cards are solid, so they read over the cloth */}
      <section className="section relative isolate overflow-hidden">
        <Image
          src={photos[services.length]}
          alt=""
          fill
          sizes="100vw"
          aria-hidden
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-brand-900/80" aria-hidden />
        <div className="container">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="eyebrow text-gold-400">Why YADIMS</p>
            <h2 className="mt-4 text-display-sm text-white md:text-display-md">
              What a family shop can do that a warehouse cannot
            </h2>
            <span className="rule-gold mx-auto mt-6 block" aria-hidden />
          </div>
          <WhyChooseUs items={whyChooseUs} />
        </div>
      </section>

      <ContactBanner />
    </>
  );
}
