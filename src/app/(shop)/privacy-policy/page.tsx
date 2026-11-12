import type { Metadata } from "next";

import { pageMetadata } from "@/lib/seo";
import { legalDocuments } from "@/data/legal";
import { LegalPage } from "@/components/legal/legal-page";

const document = legalDocuments["privacy-policy"];

export const metadata: Metadata = pageMetadata({
  title: document.title,
  description: document.summary,
  path: "/privacy-policy",
});

export default function Page() {
  return <LegalPage document={document} />;
}
