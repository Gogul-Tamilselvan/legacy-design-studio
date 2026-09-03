import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { About } from "@/components/sections/About";
import { Father } from "@/components/sections/Father";
import { LegacySection } from "@/components/sections/LegacySection";

const title = "About the Studio — Aadesh Interiors";
const description =
  "The story of Aadesh Interiors: a principal designer shaped by three decades of family craftsmanship, formal training in Chennai and Milan, and a quiet, plan-first philosophy.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the studio"
        lines={["Design is", "our family", "language."]}
        intro="Aadesh Interiors pairs a young designer's formal training with a thirty-year family legacy of building — one studio, two generations, a single standard of finish."
      />
      <About />
      <Father />
      <LegacySection />
    </>
  );
}
