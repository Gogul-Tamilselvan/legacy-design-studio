import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Father } from "@/components/sections/Father";
import { LegacySection } from "@/components/sections/LegacySection";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { DesignPhilosophy } from "@/components/sections/DesignPhilosophy";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { Process } from "@/components/sections/Process";
import { Achievements } from "@/components/sections/Achievements";
import { Testimonials } from "@/components/sections/Testimonials";
import { GallerySection } from "@/components/sections/GallerySection";
import { Contact } from "@/components/sections/Contact";

const title = "Aadesh Interiors — Luxury Interior Design Studio, Chennai";
const description =
  "Award-winning interior design studio in Chennai. Three decades of family craftsmanship behind residential, villa, apartment and commercial interiors delivered turnkey.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* This block scrolls up and overlaps the pinned (sticky) hero,
          giving the hero a fixed-in-place feel behind the content. */}
      <div className="relative z-10 bg-background shadow-[0_-40px_80px_-30px_rgba(61,50,41,0.5)]">
        <About />
        <Father />
        <LegacySection />
        <ServicesAccordion />
        <ProjectsShowcase />
        <DesignPhilosophy />
        <Process />
        <Achievements />
        <Testimonials />
        <GallerySection />
        <Contact tone="light" />
      </div>
    </>
  );
}
