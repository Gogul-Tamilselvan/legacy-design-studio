import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Father } from "@/components/sections/Father";
import { LegacySection } from "@/components/sections/LegacySection";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { Services } from "@/components/sections/Services";
import { RoomShowcase } from "@/components/sections/RoomShowcase";
import { Philosophy } from "@/components/sections/Philosophy";
import { Process } from "@/components/sections/Process";
import { Achievements } from "@/components/sections/Achievements";
import { Testimonials } from "@/components/sections/Testimonials";
import { GallerySection } from "@/components/sections/GallerySection";
import { Contact } from "@/components/sections/Contact";

const title = "Aadesh Interiors — Luxury Interior Design Studio, Chennai";
const description =
  "Award-winning interior design studio in Chennai. Three decades of family craftsmanship behind residential, villa, apartment and commercial interiors delivered turnkey.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Father />
      <LegacySection />
      <PortfolioPreview />
      <Services />
      <RoomShowcase />
      <Philosophy />
      <Process />
      <Achievements />
      <Testimonials />
      <GallerySection />
      <Contact />
    </>
  );
}
