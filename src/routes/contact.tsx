import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/PageHero";
import { Contact } from "@/components/sections/Contact";

const title = "Contact — Aadesh Interiors";
const description =
  "Book a design consultation with Aadesh Interiors, Chennai. Tell us about your home, villa, apartment or commercial space and we will respond within one working day.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        lines={["Let's design", "the way", "you live."]}
        intro="Share a few details about your space and timeline. Every enquiry is answered personally — usually within one working day."
      />
      <Contact />
    </>
  );
}
