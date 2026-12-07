import { SafeImage as Image } from "@/components/shared/safe-image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { brand } from "@/data/images";
import { getShowcasePhotos } from "@/lib/queries/showcase";

/**
 * A photograph for a header that was not given one: one of the shop's own
 * fabric or gallery photos, chosen by the page title so each page keeps the
 * same picture and neighbouring pages differ. Falls back to the gown still.
 */
async function pickHeaderImage(seed: string): Promise<string> {
  const photos = await getShowcasePhotos().catch(() => []);
  if (!photos.length) return brand.heroPoster;
  let hash = 0;
  for (const ch of seed) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return photos[hash % photos.length].image_url;
}

interface Crumb {
  name: string;
  href: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  image?: string;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}

/**
 * Shared page masthead: a dark editorial banner over a photograph. Pages that
 * pass no `image` get one of the shop's own photos (never a plain white
 * header — the owner wants every page to show cloth).
 */
export async function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  align = "left",
  className,
  children,
}: PageHeaderProps) {
  const background = image ?? (await pickHeaderImage(title));
  const dark = true;
  const centered = align === "center";
  const crumbs: Crumb[] = [{ name: "Home", href: "/" }, ...breadcrumbs];

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        dark ? "bg-brand-900 text-white" : "border-b border-border bg-secondary/40",
        className,
      )}
    >
      <Image
        src={background}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
        aria-hidden
      />
      {/* Deep green on the text side, letting the cloth show through on the other */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/95 via-brand-900/75 to-brand-900/35"
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-900/60 to-transparent" aria-hidden />

      <div
        className={cn(
          "container py-16 md:py-24",
          centered && "flex flex-col items-center text-center",
        )}
      >
        <nav aria-label="Breadcrumb">
          <ol
            className={cn(
              "flex flex-wrap items-center gap-1.5 text-xs",
              dark ? "text-white/55" : "text-muted-foreground",
              centered && "justify-center",
            )}
          >
            {crumbs.map((crumb, i) => (
              <li key={crumb.href} className="flex items-center gap-1.5">
                {i > 0 ? <ChevronRight className="h-3 w-3 opacity-50" aria-hidden /> : null}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className={dark ? "text-white" : "text-foreground"}>
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.href} className="link-underline hover:opacity-100">
                    {crumb.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow ? (
          <p className={cn("eyebrow mt-7", dark && "text-gold-400")}>{eyebrow}</p>
        ) : null}

        <h1 className={cn("mt-4 text-display-lg", dark ? "text-white" : "text-foreground")}>
          {title}
        </h1>

        {description ? (
          <p
            className={cn(
              "mt-6 max-w-2xl text-[1.0625rem] leading-relaxed",
              dark ? "text-white/70" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}

        {children ? <div className="mt-9">{children}</div> : null}
      </div>

      <BreadcrumbJsonLd items={crumbs} />
    </section>
  );
}
