"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { SplitLines } from "@/components/SplitLines";
import { Reveal, RevealImage } from "@/components/Reveal";
import { fetchPublishedProjects } from "@/lib/supabase/projects";

export function ProjectsGrid() {
  const [filter, setFilter] = useState("All");
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["published-projects"],
    queryFn: fetchPublishedProjects,
  });

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <main className="bg-paper">
      {/* ── Manifesto header ─────────────────────────────────────── */}
      <header className="border-b border-border px-6 pb-16 pt-36 md:px-12 md:pb-20 md:pt-48">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
            <span>Selected Work</span>
            <span className="tabular">{projects.length} projects</span>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <SplitLines
              lines={["Every project", "is a different", "question."]}
              lineClassName="font-display text-[clamp(2.25rem,11vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.02em] md:text-[6.5vw] md:leading-[0.94]"
            />
            <Reveal delay={0.2} y={20}>
              <p className="max-w-md text-base leading-relaxed text-foreground/80">
                Penthouses, villas, apartments, workspaces and hospitality interiors — each a specific answer to how a
                particular client lives, works or welcomes their guests.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* ── Filter rail ──────────────────────────────────────────── */}
      <div className="sticky top-0 z-30 border-b border-border bg-paper/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1300px] items-center gap-x-8 gap-y-3 overflow-x-auto px-6 py-4 no-scrollbar md:px-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`shrink-0 text-[0.68rem] uppercase tracking-[0.22em] transition-colors duration-300 ${
                filter === c ? "text-bronze" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
              {filter === c && <span className="tabular ml-2 text-clay">{list.length}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ── Gallery grid ─────────────────────────────────────────── */}
      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group block"
                >
                  {/* Image tile */}
                  <div className="relative overflow-hidden">
                    <RevealImage
                      src={p.cover}
                      alt={`${p.name} — ${p.category} in ${p.location}`}
                      width={1200}
                      height={1500}
                      className="img-edge aspect-[4/5]"
                      imgClassName="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <span className="pointer-events-none absolute left-4 top-4 font-display text-3xl font-semibold leading-none text-paper mix-blend-difference">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* hover veil + view cue */}
                    <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 p-4 text-[0.65rem] uppercase tracking-[0.24em] text-background">
                        View case study
                        <span aria-hidden className="text-bronze transition-transform duration-500 group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                  </div>

                  {/* Caption */}
                  <div className="mt-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[0.62rem] uppercase tracking-[0.22em] text-bronze">{p.category}</span>
                      <span className="h-px w-6 bg-border" />
                      <span className="tabular text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
                        {p.year}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold leading-tight tracking-[-0.01em] transition-colors duration-300 group-hover:text-bronze md:text-2xl">
                      {p.name}
                    </h2>
                    <p className="mt-1 text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground">
                      {p.location}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {isLoading && (
            <div className="flex justify-center py-24">
              <Loader2 className="h-6 w-6 animate-spin text-bronze" />
            </div>
          )}
          {!isLoading && list.length === 0 && (
            <p className="border-t border-border py-24 text-center text-sm text-muted-foreground">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}