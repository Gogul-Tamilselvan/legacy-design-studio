import type { Metadata } from "next";
import { ContactFlow } from "./ContactFlow";

const title = "Contact — Aadesh & Associates";
const description =
  "Get in touch with Aadesh & Associates, Coimbatore. Tell us about your home, office or commercial space and we will respond within one working day.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function ContactPage() {
  return <ContactFlow />;
}