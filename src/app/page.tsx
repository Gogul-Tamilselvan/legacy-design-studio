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
import { HeadInjector } from "@/components/HeadInjector";
import { metadataForPage } from "@/lib/supabase/page-meta";

// Always render fresh so admin edits show without a rebuild.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return metadataForPage("home", {
    title: "Aadesh & Associates — Interior Design & Architecture, Coimbatore",
    description:
      "Interior design and architecture practice in Coimbatore. Three decades of family craftsmanship behind residential, commercial, office and turnkey interiors.",
  });
}

export default function HomePage() {
  return (
    <>
      <HeadInjector pageId="home" />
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
        <Contact tone="light" fullHeight />
      </div>
    </>
  );
}
