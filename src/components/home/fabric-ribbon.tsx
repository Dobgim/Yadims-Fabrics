import type { CategoryRow } from "@/types/database";

/**
 * A slow ribbon of the shop's own cloth names, running beneath the hero like a
 * selvedge. Pauses on hover; the duplicate run makes the loop seamless.
 */
export function FabricRibbon({ categories }: { categories: CategoryRow[] }) {
  const names = categories.map((c) => c.name);
  if (!names.length) return null;

  // Short lists are repeated so one run is always wider than the screen.
  const run = Array.from({ length: Math.ceil(8 / names.length) }, () => names).flat();

  return (
    <div className="relative overflow-hidden border-y border-gold-400/20 bg-brand-900 py-5 text-white">
      <p className="sr-only">Fabrics we stock: {names.join(", ")}</p>
      {/* Edge fades sit on the still frame, not the moving strip */}
      <span
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-brand-900 to-transparent md:w-32"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-brand-900 to-transparent md:w-32"
        aria-hidden
      />
      <div
        className="flex w-max animate-marquee hover:[animation-play-state:paused]"
        aria-hidden
      >
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {run.map((name, i) => (
              <li key={`${name}-${i}`} className="flex items-center">
                <span className="px-8 font-display text-2xl italic text-white/85 md:text-3xl">
                  {name}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-400" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
