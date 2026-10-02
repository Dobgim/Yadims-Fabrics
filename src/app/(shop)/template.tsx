/**
 * Unlike a layout, a template remounts on every navigation, so each storefront
 * page eases in as it arrives. CSS-driven (see `.page-enter`), so a page whose
 * scripts never load still shows.
 */
export default function StorefrontTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
