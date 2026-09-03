import type { Metadata } from "next";
import { ProjectsGrid } from "./ProjectsGrid";

const title = "Projects — Aadesh Interiors, Chennai";
const description =
  "Selected interior design case studies: penthouses, villas, apartments, workspaces and hospitality interiors delivered by Aadesh Interiors.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function ProjectsPage() {
  return <ProjectsGrid />;
}
