import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import { galleryCategories } from "@/data/content";
import { getShowcasePhotos } from "@/lib/queries/showcase";
import { PageHeader } from "@/components/shared/page-header";
import { MasonryGallery } from "@/components/gallery/masonry-gallery";
import { ContactBanner } from "@/components/shared/contact-banner";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Lace & Bridal Fabric Photo Gallery – Yaoundé, Cameroon",
  description:
    "Photos of every lace, beaded lace, brocade and bridal fabric at YADIMS Fabrics, Tam-Tam, Yaoundé — plus the shop and our customers' outfits. Order any one on WhatsApp.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const items = await getShowcasePhotos();

  return (
    <>
      <PageHeader
        eyebrow="Inside the shop"
        title="Gallery"
        description="Every fabric we sell, the bolt wall, the lace table, and the pieces our customers have made — photographed as they are. Tap any photo to order it on WhatsApp."
        breadcrumbs={[{ name: "Gallery", href: "/gallery" }]}
      />

      <section className="section">
        <div className="container">
          <MasonryGallery items={items} categories={galleryCategories} />
        </div>
      </section>

      <ContactBanner />
    </>
  );
}
