/**
 * Brand assets.
 *
 * Product photographs are never stock: every picture of a fabric for sale is
 * uploaded by the shop through the dashboard and lives in Supabase Storage, so
 * a customer looking at a listing is looking at cloth the shop actually has.
 *
 * Decorative media is allowed alongside that (the owner relaxed the original
 * no-stock rule for backgrounds): the logo, the mark, a vector drape, and the
 * stock film of gowns behind the hero. These set the mood; none of them is
 * presented as something the shop sells.
 */

export const brand = {
  /** Full circular lockup: rings, needle-and-thread, wordmark, tagline. */
  logo: "/brand/yadims-logo.svg",
  /** Needle-and-thread disc alone, for tight spaces and the browser tab. */
  mark: "/brand/yadims-mark.svg",
  /** Vector drape painted behind the hero, so it is never a flat colour. */
  backdrop: "/brand/fabric-backdrop.svg",
  /**
   * Hero background film: a bridal boutique, racks of lace gowns, a client
   * choosing a dress. Stock footage from Mixkit (clip 51221, Mixkit Free
   * License: commercial use, no attribution required), the first 12 s
   * re-encoded at 1920×1080 H.264, muted, ~3.1 MB, with a green fade at each
   * end so the loop restarts cleanly. Replace the file to change the film; keep it
   * muted, landscape and small for mobile data.
   */
  heroVideo: "/brand/hero-dresses.mp4",
  /** A frame of the film, shown while it loads. */
  heroPoster: "/brand/hero-dresses-poster.jpg",
  /**
   * Christmas section photo: a red-and-gold decorated tree with wrapped gifts.
   * Photo by Lisett Kruusimäe on Pexels (pexels.com/photo/14387639; Pexels
   * License: free for commercial use, no attribution required). Seasonal mood
   * only — not presented as anything the shop sells.
   */
  christmasTree: "/brand/christmas-tree.jpg",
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

