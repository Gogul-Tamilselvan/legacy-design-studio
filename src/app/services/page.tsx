import type { Metadata } from "next";
import { ServicesIndex } from "./ServicesIndex";
import { HeadInjector } from "@/components/HeadInjector";
import { metadataForPage } from "@/lib/supabase/page-meta";

// Always render fresh so admin edits show without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return metadataForPage("services", {
    title: "Services — Aadesh & Associates",
    description:
      "Full-scope interior design services in Coimbatore: residential, commercial and office interiors, space planning, custom design, renovation and turnkey execution.",
  });
}

export default function ServicesPage() {
  return (
    <>
      <HeadInjector pageId="services" />
      <ServicesIndex />
    </>
  );
}