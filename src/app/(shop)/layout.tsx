import { getSearchIndex } from "@/lib/queries/products";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { WhatsAppFab } from "@/components/shared/whatsapp-fab";
import { WelcomePopup } from "@/components/shared/welcome-popup";
import { ScrollProgress } from "@/components/shared/scroll-progress";

// Re-render storefront pages at least hourly so the seasonal (Christmas /
// New Year) banner switches itself on and off without a redeploy.
export const revalidate = 3600;

export default async function StorefrontLayout({ children }: { children: React.ReactNode }) {
  // Built here so the header search reads the live catalogue rather than a
  // bundled copy of it.
  const searchIndex = await getSearchIndex();

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollProgress />
      <AnnouncementBar />
      <Navbar searchIndex={searchIndex} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFab />
      <WelcomePopup />
    </div>
  );
}
