import type { Metadata } from "next";
import { AboutEditorial } from "./AboutEditorial";

const title = "About the Studio — Aadesh & Associates";
const description =
  "The story of Aadesh & Associates and its founder Aadesh — over 30 years of interior design built on creativity, trust and a deep understanding of every client, based in Coimbatore.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function AboutPage() {
  return <AboutEditorial />;
}