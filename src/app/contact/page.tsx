import type { Metadata } from "next";
import { ContactFlow } from "./ContactFlow";
import { HeadInjector } from "@/components/HeadInjector";
import { metadataForPage } from "@/lib/supabase/page-meta";

// Always render fresh so admin edits show without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return metadataForPage("contact", {
    title: "Contact — Aadesh & Associates",
    description:
      "Get in touch with Aadesh & Associates, Coimbatore. Tell us about your home, office or commercial space and we will respond within one working day.",
  });
}

export default function ContactPage() {
  return (
    <>
      <HeadInjector pageId="contact" />
      <ContactFlow />
    </>
  );
}