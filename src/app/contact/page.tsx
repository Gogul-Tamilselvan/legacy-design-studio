import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

const title = "Contact — Aadesh Interiors";
const description =
  "Book a design consultation with Aadesh Interiors, Chennai. Tell us about your home, villa, apartment or commercial space and we will respond within one working day.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function ContactPage() {
  return <Contact tone="light" fullHeight />;
}
