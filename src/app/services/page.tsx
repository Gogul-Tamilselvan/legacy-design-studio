import type { Metadata } from "next";
import { ServicesIndex } from "./ServicesIndex";

const title = "Services — Aadesh & Associates";
const description =
  "Full-scope interior design services in Coimbatore: residential, commercial and office interiors, space planning, custom design, renovation and turnkey execution.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function ServicesPage() {
  return <ServicesIndex />;
}