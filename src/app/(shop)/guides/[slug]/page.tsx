import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock } from "lucide-react";

import { siteConfig } from "@/config/site";
import { getGuide, guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import { getPagePhotos } from "@/lib/queries/showcase";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageHeader } from "@/components/shared/page-header";
import { PhotoPanel } from "@/components/shared/photo-panel";
import { ContactBanner } from "@/components/shared/contact-banner";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { ArticleJsonLd, FaqJsonLd } from "@/components/seo/json-ld";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Not found" };
  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${slug}` });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const [photo] = await getPagePhotos(`guide-${slug}`, 1);
  const others = guides.filter((g) => g.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={guide.titleFr}
        title={guide.headline}
        description={guide.intro}
        breadcrumbs={[
          { name: "Fabric Guide", href: "/guides" },
          { name: guide.headline, href: `/guides/${slug}` },
        ]}
      />

      <section className="section">
        <div className="container grid gap-14 lg:grid-cols-[1fr_20rem] lg:gap-20">
          <article className="min-w-0 max-w-3xl">
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" aria-hidden /> {guide.readMinutes} min read ·{" "}
              {siteConfig.name}
            </p>

            <div lang="fr" className="mt-6 rounded-3xl bg-secondary/60 p-6 text-[0.95rem] leading-relaxed text-muted-foreground">
              <p className="mb-1 text-xs font-medium uppercase tracking-wider text-brand-600">
                En français
              </p>
              {guide.summaryFr}
            </div>

            <div className="mt-12 space-y-12">
              {guide.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl md:text-3xl">{section.heading}</h2>
                  <span className="rule-gold mt-4 block" aria-hidden />
                  {section.paragraphs?.map((p, i) => (
                    <p key={i} className="mt-5 text-[1.0625rem] leading-[1.85] text-muted-foreground">
                      {p}
                    </p>
                  ))}
                  {section.list ? (
                    <ul className="mt-5 space-y-3">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[1.0625rem] leading-relaxed">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.table ? (
                    <div className="mt-6 overflow-x-auto rounded-3xl border border-border">
                      <table className="w-full min-w-[30rem] text-left text-sm">
                        <thead className="bg-secondary/60 text-xs uppercase tracking-wider text-muted-foreground">
                          <tr>
                            {section.table.head.map((h) => (
                              <th key={h} scope="col" className="px-5 py-4 font-medium">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {section.table.rows.map(([a, b, c]) => (
                            <tr key={a}>
                              <th scope="row" className="px-5 py-3.5 font-medium">
                                {a}
                              </th>
                              <td className="px-5 py-3.5 tabular-nums">{b}</td>
                              <td className="px-5 py-3.5 text-muted-foreground">{c}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              ))}
            </div>

            {/* Questions */}
            <section className="mt-16">
              <h2 className="font-display text-2xl md:text-3xl">Questions</h2>
              <span className="rule-gold mt-4 block" aria-hidden />
              <Accordion type="single" collapsible className="mt-4">
                {guide.faqs.map((item, i) => (
                  <AccordionItem key={item.q} value={`q-${i}`}>
                    <AccordionTrigger className="py-5 text-left font-display text-lg hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            <div className="mt-12 flex flex-wrap gap-3">
              <Button asChild variant="luxe" size="lg">
                <Link href={guide.cta.href}>
                  {guide.cta.label} <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-[#25D366] text-white hover:bg-[#1EBE5A]">
                <a
                  href={whatsappLink(
                    siteConfig.contact.whatsapp,
                    `Hello YADIMS, I read your guide "${guide.headline}" and have a question.`,
                  )}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <WhatsAppIcon /> Ask us on WhatsApp
                </a>
              </Button>
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <PhotoPanel src={photo} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 20rem, 92vw" />
            <div className="rounded-4xl border border-border/70 bg-card p-7">
              <h2 className="font-display text-lg">More from the Fabric Guide</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="link-underline text-muted-foreground hover:text-foreground">
                      {g.headline}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/guides" className="link-underline text-brand-600">
                    All guides
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <ContactBanner />

      <ArticleJsonLd
        slug={slug}
        headline={guide.headline}
        description={guide.description}
        published={guide.published}
        image={photo}
      />
      <FaqJsonLd items={guide.faqs} />
    </>
  );
}
