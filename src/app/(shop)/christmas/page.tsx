import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getFeaturedProducts, getNewArrivals } from "@/lib/queries/products";
import { pageMetadata } from "@/lib/seo";
import { getFestiveSeason, shopWeekday } from "@/lib/season";
import { ChristmasSection } from "@/components/home/christmas-section";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactBanner } from "@/components/shared/contact-banner";
import { ProductGrid } from "@/components/shop/product-grid";
import { CutoffTable, RegionLinks, locationWhatsappHref } from "@/components/locations/location-blocks";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Christmas & New Year Fabrics in Cameroon – Lace & Aso-Ebi",
  description:
    "Festive lace, beaded lace, brocade and matching family aso-ebi for Christmas and New Year. Delivered across Cameroon — see the order-by date for your town.",
  path: "/christmas",
});

const ideas = [
  {
    title: "Christmas Day & church",
    body: "Beaded and French lace for the Christmas service and the family lunch — elegant without being bridal.",
  },
  {
    title: "Matching family outfits",
    body: "Tell us how many people. We hold one dye lot so every piece matches, and cut each length the same.",
  },
  {
    title: "New Year's Eve parties",
    body: "Sequin lace, tulle lace and brocade that catch the light for the 31st and the Saint-Sylvestre.",
  },
  {
    title: "December weddings & dot",
    body: "Bridal lace and aso-ebi for the many weddings and traditional marriages held during the holidays.",
  },
];

export default async function ChristmasPage() {
  const season = getFestiveSeason();
  const [featured, newArrivals] = await Promise.all([getFeaturedProducts(8), getNewArrivals(8)]);
  const seen = new Set<string>();
  const products = [...newArrivals, ...featured]
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
    .slice(0, 8);

  return (
    <>
      <PageHeader
        eyebrow="Tissus de fête · Noël & Nouvel An"
        title="Christmas & New Year fabrics"
        description="Lace, beaded lace, brocade and matched family cloth for the festive season — sent from our Yaoundé shop to every region of Cameroon. Tailors are busy in December, so order your fabric early."
        breadcrumbs={[{ name: "Christmas fabrics", href: "/christmas" }]}
      >
        <Button asChild variant="luxe" size="lg" className="bg-[#25D366] text-white hover:bg-[#1EBE5A]">
          <a
            href={locationWhatsappHref(undefined, " for Christmas")}
            target="_blank"
            rel="noreferrer noopener"
          >
            <WhatsAppIcon /> Order on WhatsApp
          </a>
        </Button>
      </PageHeader>

      {season ? <ChristmasSection initialWeekday={shopWeekday()} /> : null}

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What to wear"
            title="Fabric for every festive occasion"
            className="mb-12"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ideas.map((idea) => (
              <div key={idea.title} className="rounded-4xl border border-border bg-card p-7">
                <h3 className="font-display text-lg">{idea.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{idea.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {products.length ? (
        <section className="section bg-secondary/50">
          <div className="container">
            <SectionHeading
              eyebrow="In stock now"
              title="Festive fabrics ready to send"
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

      <section className="section">
        <div className="container max-w-4xl">
          <SectionHeading
            eyebrow="Commandez à temps"
            title={season ? "Order-by dates for your town" : "Delivery times"}
            description={
              season
                ? "To receive your fabric in time — and leave your tailor time to sew — order by these dates."
                : "The festive order-by dates appear here from mid-November."
            }
            className="mb-10"
          />
          <CutoffTable showFestive={Boolean(season)} />
        </div>
      </section>

      <section className="section bg-secondary/50">
        <div className="container">
          <SectionHeading eyebrow="All ten regions" title="Find your town" className="mb-12" />
          <RegionLinks />
        </div>
      </section>

      <ContactBanner />
    </>
  );
}
