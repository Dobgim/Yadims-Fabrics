import { SafeImage as Image } from "@/components/shared/safe-image";
import { cn } from "@/lib/utils";

/**
 * A framed photograph to sit beside text — rounded, gold hairline, soft
 * shadow. Decorative by default (empty alt): the text beside it carries the
 * meaning. Pass `alt` when the picture itself says something.
 */
export function PhotoPanel({
  src,
  alt = "",
  className,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 40vw, 92vw",
  priority = false,
}: {
  src: string;
  alt?: string;
  className?: string;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-4xl bg-brand-900 shadow-lift ring-1 ring-gold-400/30",
        aspect,
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        aria-hidden={alt ? undefined : true}
        className="object-cover transition-transform duration-1000 ease-luxe hover:scale-[1.04]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/35 via-transparent to-transparent"
        aria-hidden
      />
    </div>
  );
}
