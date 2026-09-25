"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { ActionButton } from "@/components/ActionButton";
import { fetchPublishedProjects } from "@/lib/supabase/projects";

export function ProjectsShowcase() {
  const { data: all = [] } = useQuery({
    queryKey: ["published-projects"],
    queryFn: fetchPublishedProjects,
  });
  const featured = all.slice(0, 4);

  return (
    <section
      id="projects"
      className="flex min-h-screen flex-col justify-center bg-background px-6 pt-8 pb-20 text-foreground md:px-12 md:pt-10 md:pb-28"
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Header */}
        <div className="flex items-end justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">04</span>
            <p className="eyebrow">Selected work</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">
            Selected · {new Date().getFullYear()}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SplitLines
            lines={["Projects that", "speak quietly."]}
            lineClassName="font-display text-5xl font-semibold leading-[1.04] tracking-[-0.01em] md:text-7xl"
          />
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">
            A selection of residences, villas and commercial spaces delivered turnkey — each planned around how it is
            actually lived in, then finished to last.
          </p>
        </div>

        {/* Four-card gallery */}
        <Reveal
          className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:gap-6 lg:grid-cols-4"
          items
          stagger={0.08}
        >
          {featured.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group relative block overflow-hidden">
              <div className="relative aspect-[3/5] w-full overflow-hidden bg-sand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.cover}
                  alt={`${p.name} — ${p.category}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                {/* Legibility scrims: strong dark bands at top and bottom */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-ink/85 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/90 to-transparent" />

                {/* Title — top */}
                <h3 className="absolute inset-x-0 top-0 break-words p-4 font-display text-base font-semibold uppercase leading-tight text-white [text-shadow:0_1px_10px_rgb(0_0_0_/_0.6)] sm:p-5 sm:text-lg md:text-xl">
                  {p.name}
                </h3>

                {/* Category — bottom */}
                <p className="absolute inset-x-0 bottom-0 break-words p-4 text-[0.58rem] uppercase tracking-[0.2em] text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0_/_0.7)] sm:p-5 sm:text-[0.6rem] sm:tracking-[0.28em]">
                  {[p.category, p.location].filter(Boolean).join(" · ")}
                </p>
              </div>
            </Link>
          ))}
        </Reveal>

        <div className="mt-16 flex justify-center md:mt-20">
          <ActionButton href="/projects">View all projects</ActionButton>
        </div>
      </div>
    </section>
  );
}
