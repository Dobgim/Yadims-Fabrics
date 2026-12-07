/**
 * True when the visitor has asked to save data or is on a slow connection.
 * Most visitors are on mobile data in Cameroon, where a 3 MB background film
 * costs them money and delays the page. Unknown (no Network Information API,
 * e.g. Safari) counts as fine.
 */
export function prefersLightMedia(): boolean {
  if (typeof navigator === "undefined") return false;
  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
  ).connection;
  if (!connection) return false;
  return Boolean(connection.saveData) || /(^|-)(2g|3g)$/.test(connection.effectiveType ?? "");
}
