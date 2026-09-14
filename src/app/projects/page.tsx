import type { Metadata } from "next";
import { ProjectsGrid } from "./ProjectsGrid";
import { HeadInjector } from "@/components/HeadInjector";
import { metadataForPage } from "@/lib/supabase/page-meta";

// Always render fresh so admin edits show without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return metadataForPage("projects", {
    title: "Projects — Aadesh & Associates, Coimbatore",
    description:
      "Selected interior design case studies: penthouses, villas, apartments, workspaces and hospitality interiors delivered by Aadesh & Associates.",
  });
}

export default function ProjectsPage() {
  return (
    <>
      <HeadInjector pageId="projects" />
      <ProjectsGrid />
    </>
  );
}
