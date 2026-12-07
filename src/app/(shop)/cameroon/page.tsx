import type { Metadata } from "next";


import { pageMetadata } from "@/lib/seo";
import { getFestiveSeason } from "@/lib/season";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactBanner } from "@/components/shared/contact-banner";
import {
  CutoffTable,
  FestiveBanner,
  RegionLinks,
  locationWhatsappHref,
} from "@/components/locations/location-blocks";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Fabric Delivery Across Cameroon – All 10 Regions",
  description:
    "Lace, bridal and aso-ebi fabric delivered to Yaoundé, Douala, Buea, Bamenda, Bafoussam, Garoua, Maroua, Ngaoundéré, Bertoua and Ebolowa. Order on WhatsApp.",
  path: "/cameroon",
});

export default function CameroonPage() {
  const season = getFestiveSeason();

  return (
    <>
      <PageHeader
        eyebrow="Livraison partout au Cameroun"
        title="Fabric delivered to all 10 regions of Cameroon"
        description="One shop in Yaoundé, customers in every region. Message us on WhatsApp from anywhere in Cameroon — we send photos and video of the real fabric, agree the price, and deliver to your town."
        breadcrumbs={[{ name: "Delivery across Cameroon", href: "/cameroon" }]}
      >
        <Button asChild variant="luxe" size="lg" className="bg-[#25D366] text-white hover:bg-[#1EBE5A]">
          <a href={locationWhatsappHref()} target="_blank" rel="noreferrer noopener">
            <WhatsAppIcon /> Order on WhatsApp
          </a>
        </Button>
      </PageHeader>

      <FestiveBanner />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Choose your town"
            title="Where are you ordering from?"
            description="Each page shows the delivery time, how to pay and the towns covered in that region."
            className="mb-12"
          />
          <RegionLinks />
        </div>
      </section>

      <section className="section bg-secondary/50">
        <div className="container max-w-4xl">
          <SectionHeading
            eyebrow="Delivery times"
            title={season ? "Delivery times & festive order-by dates" : "Delivery times"}
            description="Yaoundé same day, Douala next day, every other region two to four working days. Cash on delivery in Yaoundé and Douala; Mobile Money or bank transfer everywhere."
            className="mb-10"
          />
          <CutoffTable showFestive={Boolean(season)} />
          <p lang="fr" className="mt-6 text-sm text-muted-foreground">
            Dentelle perlée, dentelle de mariage, brocart et tissus aso-ebi livrés dans les dix
            régions : Centre, Littoral, Sud-Ouest, Nord-Ouest, Ouest, Adamaoua, Nord,
            Extrême-Nord, Est et Sud.
          </p>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}
