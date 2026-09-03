import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";

const title = "Services — Aadesh Interiors";
const description =
  "Full-scope interior design services in Chennai: space planning, bespoke joinery, material and lighting curation and turnkey execution, delivered in six clear stages.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        lines={["From first plan", "to final", "handover."]}
        intro="Every commission is delivered end-to-end by one accountable studio — explore the scope below and follow the six-stage process we run on every project."
      />
      <Services />
      <Process />
    </>
  );
}
