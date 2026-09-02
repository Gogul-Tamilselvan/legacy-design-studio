import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { PortfolioPreview } from "@/components/sections/PortfolioPreview";
import { RoomShowcase } from "@/components/sections/RoomShowcase";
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
      <PortfolioPreview />
      <RoomShowcase />
      <Testimonials />
      <GallerySection />
      <Contact />
    </>
  );
}
