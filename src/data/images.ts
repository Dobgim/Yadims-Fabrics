/**
 * Brand assets.
 *
 * Product photographs are never stock: every picture of a fabric for sale is
 * uploaded by the shop through the dashboard and lives in Supabase Storage, so
 * a customer looking at a listing is looking at cloth the shop actually has.
 *
 * Decorative brand media is allowed alongside that (the owner relaxed the
 * original no-stock rule for backgrounds): the logo, the mark, a vector drape,
 * and the looping silk film behind the hero. These set the mood; none of them
 * is presented as a product.
 */

export const brand = {
  /** Full circular lockup: rings, needle-and-thread, wordmark, tagline. */
  logo: "/brand/yadims-logo.svg",
  /** Needle-and-thread disc alone, for tight spaces and the browser tab. */
  mark: "/brand/yadims-mark.svg",
  /** Vector drape painted behind the hero, so it is never a flat colour. */
  backdrop: "/brand/fabric-backdrop.svg",
  /**
   * 20-second seamless loop of burgundy satin folds (1280×720 H.264, ~1.3 MB),
   * rendered from the same folds as the live hero silk. Replace the file to
   * change the film; keep it muted, looping and small for mobile data.
   */
  silkVideo: "/brand/silk-loop.mp4",
  /** First frame of the film, shown while it loads. */
  silkPoster: "/brand/silk-loop-poster.jpg",
} as const;

/** Shown wherever a photograph has not been uploaded yet. */
export const PHOTO_PLACEHOLDER = "/shop/placeholder.svg";

/**
 * The owner's own shop photographs, dropped into `public/shop/` by hand.
 * Optional: anything not supplied simply does not render.
 */
export const shopPhotos = {
  boltWall: "/shop/bolt-wall.jpg",
  laceShelves: "/shop/lace-shelves.jpg",
  mannequin: "/shop/mannequin-drape.jpg",
  displayWall: "/shop/display-wall.jpg",
} as const;

export const allShopPhotos = Object.values(shopPhotos);

