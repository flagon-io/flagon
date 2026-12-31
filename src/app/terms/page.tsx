import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getLegalDoc } from "@/lib/legal";

const { title, description } = getLegalDoc("terms");

export const metadata: Metadata = { title, description };

export default function TermsPage() {
  return <LegalPage slug="terms" />;
}
