import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Services } from "@/components/sections/Services";
import { RoomShowcase } from "@/components/sections/RoomShowcase";
import { Process } from "@/components/sections/Process";

const title = "Services — Aadesh Interiors";
const description =
  "Full-scope interior design services in Chennai: space planning, bespoke joinery, material and lighting curation, 3D visualization and turnkey execution, delivered in six clear stages.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        lines={["From first plan", "to final", "handover."]}
        intro="Every commission is delivered end-to-end by one accountable studio — explore the scope below, swap finishes live in the 3D room, and follow the six-stage process we run on every project."
      />
      <Services />
      <RoomShowcase />
      <Process />
    </>
  );
}
