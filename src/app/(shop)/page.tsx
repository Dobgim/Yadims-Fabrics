import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { whyChooseUs } from "@/data/company";
import {
  getCategories,
  getCollections,
  getFeaturedProducts,
  getNewArrivals,
  getProductsByCollectionSlug,
} from "@/lib/queries/products";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/home/hero";
import { FabricRibbon } from "@/components/home/fabric-ribbon";
import { HowToOrder } from "@/components/home/how-to-order";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { CollectionFeature } from "@/components/home/collection-feature";
import { ProductCarousel } from "@/components/shop/product-carousel";
import { ProductGrid } from "@/components/shop/product-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhyChooseUs } from "@/components/shared/why-choose-us";
import { ContactBanner } from "@/components/shared/contact-banner";
import { Reveal } from "@/components/shared/reveal";
import { RegionLinks } from "@/components/locations/location-blocks";
import { ChristmasSection } from "@/components/home/christmas-section";
import { GalleryPreview, InstagramStrip } from "@/components/home/gallery-preview";
import { getShowcasePhotos } from "@/lib/queries/showcase";
import { guides } from "@/data/guides";
import { getFestiveSeason, shopWeekday } from "@/lib/season";
import { QuartierOrder } from "@/components/locations/quartier-order";

export const revalidate = 300;

export default async function HomePage() {
  const [categories, collections, featured, newArrivals, wedding, lace, premium] =
    await Promise.all([
      getCategories(),
      getCollections(),
      getFeaturedProducts(8),
      getNewArrivals(8),
      getProductsByCollectionSlug("wedding", 4),
      getProductsByCollectionSlug("stone-lace", 4),
      getProductsByCollectionSlug("premium", 3),
    ]);

  const showcase = await getShowcasePhotos();

  const weddingCollection = collections.find((c) => c.slug === "wedding");
  const laceCollection = collections.find((c) => c.slug === "stone-lace");

  // Full counts for the feature meta strips — `wedding`/`lace` above are
  // capped at four for the grid, so they cannot be used for this.
  const [weddingCount, laceCount] = await Promise.all([
    getProductsByCollectionSlug("wedding").then((p) => p.length),
    getProductsByCollectionSlug("stone-lace").then((p) => p.length),
  ]);

  return (
    <>
      <Hero />
      {getFestiveSeason() ? <ChristmasSection initialWeekday={shopWeekday()} /> : null}

      {/* ----------------------------------- Order from your quartier */}
      <section className="py-12 md:py-16">
        <div className="container max-w-3xl">
          <QuartierOrder />
        </div>
      </section>
      <FabricRibbon categories={categories} />

      {/* -------------------------------------------------- Categories */}
      {categories.length ? (
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Browse by cloth"
            title="Featured categories"
            description="Each one chosen because we could source it well, not because the shelf needed filling."
            action={
              <Button asChild variant="outline">
                <Link href="/shop">
                  All fabrics <ArrowRight />
                </Link>
              </Button>
            }
            className="mb-14"
          />
          <Reveal preset="up">
            <CategoryShowcase categories={categories} />
          </Reveal>
        </div>
      </section>
      ) : null}

      {/* ------------------------------------------------ How to order */}
      <HowToOrder />

      {/* ---------------------------------------------- Featured fabrics */}
      {featured.length ? (
      <section className="section bg-secondary/50">
        <div className="container">
          <SectionHeading
            eyebrow="Chosen by the house"
            title="Featured fabrics"
            description="The bolts we would reach for first, and the ones we most often talk customers into."
            className="mb-14"
          />
          <Reveal preset="fade">
            <ProductCarousel products={featured} />
          </Reveal>
        </div>
      </section>
      ) : null}

      {/* ------------------------------------------------ New arrivals */}
      {newArrivals.length ? (
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Just off the bolt"
            title="New arrivals"
            description="Updated as stock lands. Lengths on new lines are limited until we know how they sell."
            action={
              <Button asChild variant="outline">
                <Link href="/collections/new-arrivals">
                  See everything new <ArrowRight />
                </Link>
              </Button>
            }
            className="mb-14"
          />
          <Reveal preset="up">
            <ProductGrid products={newArrivals.slice(0, 4)} columns={4} />
          </Reveal>
        </div>
      </section>
      ) : null}

      {/* -------------------------------------------- Wedding collection */}
      {weddingCollection && wedding.length ? (
        <section className="section bg-brand-900 text-white">
          <div className="container space-y-16">
            <CollectionFeature
              collection={weddingCollection}
              eyebrow="Collection"
              tone="dark"
              productCount={weddingCount}
            />
            {wedding.length ? (
              <Reveal preset="up">
                <ProductGrid products={wedding} columns={4} />
              </Reveal>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* --------------------------------------------- Luxury lace */}
      {laceCollection && lace.length ? (
        <section className="section">
          <div className="container space-y-16">
            <CollectionFeature
              collection={laceCollection}
              eyebrow="Collection"
              productCount={laceCount}
            />
            {lace.length ? (
              <Reveal preset="up">
                <ProductGrid products={lace} columns={4} />
              </Reveal>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------- Premium fabrics */}
      {premium.length ? (
      <section className="section bg-secondary/50">
        <div className="container">
          <SectionHeading
            eyebrow="The top of the house"
            title="Premium fabrics"
            description="Limited-length bolts from European and Asian mills. When a premium piece sells out, it rarely returns."
            action={
              <Button asChild variant="outline">
                <Link href="/collections/premium">
                  The premium collection <ArrowRight />
                </Link>
              </Button>
            }
            className="mb-14"
          />
          <Reveal preset="up">
            <ProductGrid products={premium} columns={3} />
          </Reveal>
        </div>
      </section>
      ) : null}

      {/* ------------------------------------------------- Gallery */}
      <GalleryPreview items={showcase.slice(0, 12)} total={showcase.length} />
      <InstagramStrip />

      {/* --------------------------------------------- Fabric Guide */}
      <section className="section bg-secondary/50">
        <div className="container">
          <SectionHeading
            eyebrow="Guide du tissu · Fabric Guide"
            title="Answers before you buy"
            description="How many yards you need, which lace to choose, how to organise aso-ebi, and more."
            action={
              <Button asChild variant="outline">
                <Link href="/guides">
                  All guides <ArrowRight />
                </Link>
              </Button>
            }
            className="mb-12"
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-all duration-500 ease-luxe hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="font-display text-lg leading-snug">{guide.headline}</span>
                  <span lang="fr" className="mt-1 text-xs italic text-muted-foreground">
                    {guide.titleFr}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-brand-600 transition-transform duration-500 ease-luxe group-hover:translate-x-1">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------ All ten regions */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Livraison partout au Cameroun"
            title="Delivered to all ten regions"
            description="Same day in Yaoundé, next day in Douala, two to four working days everywhere else. Choose your town to see how to order."
            className="mb-12"
          />
          <RegionLinks />
        </div>
      </section>

      {/* --------------------------------------------- Why choose us */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why YADIMS"
            title="What a family shop can do that a warehouse cannot"
            className="mb-16"
          />
          <Reveal preset="up">
            <WhyChooseUs items={whyChooseUs} />
          </Reveal>
        </div>
      </section>

      <Reveal preset="up">
        <ContactBanner />
      </Reveal>
    </>
  );
}
