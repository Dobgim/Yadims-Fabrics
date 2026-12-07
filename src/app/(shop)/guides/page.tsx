import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import { getPagePhotos } from "@/lib/queries/showcase";
import { PageHeader } from "@/components/shared/page-header";
import { ContactBanner } from "@/components/shared/contact-banner";
import { SafeImage as Image } from "@/components/shared/safe-image";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata({
  title: "Fabric Guide: Lace, Yardage, Aso-Ebi & Care Tips",
  description:
    "Practical fabric advice for Cameroon: how many yards for a gown, types of lace, organising aso-ebi, Christmas outfit ideas, buying fabric online and caring for lace.",
  path: "/guides",
});

export default async function GuidesPage() {
  const photos = await getPagePhotos("guides", guides.length);

  return (
    <>
      <PageHeader
        eyebrow="Guide du tissu · Fabric Guide"
        title="The YADIMS Fabric Guide"
        description="Straight answers to the questions we hear every day at the counter: how much to buy, which lace to choose, how to organise a group order, and how to look after your cloth."
        breadcrumbs={[{ name: "Fabric Guide", href: "/guides" }]}
      />

      <section className="section">
        <div className="container">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide, i) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-4xl border border-border/70 bg-card transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-900">
                    <Image
                      src={photos[i]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      aria-hidden
                      className="object-cover transition-transform duration-1000 ease-luxe group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" aria-hidden /> {guide.readMinutes} min read
                    </p>
                    <h2 className="mt-3 font-display text-xl leading-snug">{guide.headline}</h2>
                    <p lang="fr" className="mt-1 text-xs italic text-muted-foreground">
                      {guide.titleFr}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {guide.intro}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm text-brand-600 transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                      Read the guide <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}
