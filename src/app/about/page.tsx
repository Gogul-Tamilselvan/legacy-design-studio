import type { Metadata } from "next";
import { AboutEditorial } from "./AboutEditorial";
import { HeadInjector } from "@/components/HeadInjector";
import { metadataForPage } from "@/lib/supabase/page-meta";

// Always render fresh so admin edits show without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return metadataForPage("about", {
    title: "About the Studio — Aadesh & Associates",
    description:
      "The story of Aadesh & Associates and its founder Aadesh — over 30 years of interior design built on creativity, trust and a deep understanding of every client, based in Coimbatore.",
  });
}

export default function AboutPage() {
  return (
    <>
      <HeadInjector pageId="about" />
      <AboutEditorial />
    </>
  );
}