import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/site-data";
import { ServiceLayout, ServiceFooterNav } from "./ServiceLayouts";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service not found — Aadesh & Associates",
      robots: { index: false },
    };
  }

  const title = `${service.title} — Aadesh & Associates`;
  return {
    title,
    description: service.body,
    openGraph: { title, description: service.body, type: "article" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const next = services[(index + 1) % services.length]!;

  return (
    <>
      <ServiceLayout service={service} />
      <div className="bg-paper pb-28 pt-24 md:pb-32 md:pt-28">
        <ServiceFooterNav next={next} />
      </div>
    </>
  );
}