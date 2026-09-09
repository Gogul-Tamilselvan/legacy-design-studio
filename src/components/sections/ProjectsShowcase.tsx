"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { ActionButton } from "@/components/ActionButton";
import { projects, categories } from "@/lib/site-data";

export function ProjectsShowcase() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  // Gentle parallax on the sticky preview image as the section scrolls.
  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) return;
      gsap.to("[data-preview-parallax]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef },
  );

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  // One ref per row so we can track which project is currently centred in the
  // viewport and drive the sticky preview from scroll position.
  const rowRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    // Drop stale refs and reset active when the filtered set changes.
    rowRefs.current = rowRefs.current.slice(0, visible.length);
    setActive(0);

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the viewport centre among those intersecting.
        let best: { index: number; ratio: number } | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset["index"]);
          if (!best || entry.intersectionRatio > best.ratio) {
            best = { index, ratio: entry.intersectionRatio };
          }
        }
        if (best) setActive(best.index);
      },
      {
        // A tall row is "active" while it sits in the vertical middle band.
        rootMargin: "-45% 0px -45% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    rowRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [filter, visible.length]);

  // Keep the active index valid whenever the filtered list changes.
  const activeProject = visible[Math.min(active, visible.length - 1)] ?? visible[0];

  return (
    <section ref={sectionRef} id="projects" className="bg-background px-6 py-28 text-foreground md:px-12 md:py-40">
      <div className="mx-auto max-w-[1300px]">
        {/* Header */}
        <div className="flex items-end justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">04</span>
            <p className="eyebrow">Selected work</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">
            {projects.length} projects · {new Date().getFullYear()}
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

        {/* Category filters */}
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-border pb-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => {
                setFilter(c);
                setActive(0);
              }}
              className={`group relative text-[0.7rem] uppercase tracking-[0.22em] transition-colors duration-500 ${
                filter === c ? "text-bronze" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
              <span
                className={`absolute -bottom-[7px] left-0 h-px bg-bronze transition-all duration-500 ${
                  filter === c ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-14 text-sm text-muted-foreground">No projects in this category yet.</p>
        ) : (
          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
            {/* Scroll-driven index list */}
            <ul className="order-2 lg:order-1">
              {visible.map((p, i) => {
                const isActive = activeProject?.slug === p.slug;
                return (
                  <li
                    key={p.slug}
                    data-index={i}
                    ref={(el) => {
                      rowRefs.current[i] = el;
                    }}
                    className="border-b border-border first:border-t"
                  >
                    <Link
                      href={`/projects/${p.slug}`}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-8 md:py-16"
                    >
                      <span
                        className={`font-display text-xs tracking-[0.1em] transition-colors duration-500 ${
                          isActive ? "text-bronze" : "text-muted-foreground"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0">
                        <span
                          className={`block font-display text-xl font-semibold leading-tight transition-all duration-500 md:truncate md:text-4xl ${
                            isActive ? "text-bronze md:translate-x-2" : "text-foreground group-hover:md:translate-x-2"
                          }`}
                        >
                          {p.name}
                        </span>
                        <span className="mt-1.5 block text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                          {p.type} · {p.location.split(",")[0]}
                        </span>
                      </span>

                      <span className="flex items-center gap-4">
                        <span className="hidden text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground sm:block">
                          {p.year}
                        </span>
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-md transition-all duration-500 ${
                            isActive
                              ? "bg-ink text-background"
                              : "bg-sand text-foreground group-hover:bg-ink group-hover:text-background"
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                      </span>
                    </Link>

                    {/* Inline image for small screens */}
                    <Link
                      href={`/projects/${p.slug}`}
                      className="mb-6 block overflow-hidden rounded-lg lg:hidden"
                    >
                      <span className="block aspect-[16/10] w-full overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.cover}
                          alt={`${p.name} — ${p.type} in ${p.location}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Sticky preview (desktop) */}
            <div className="order-1 hidden lg:order-2 lg:block">
              <div data-preview-parallax className="sticky top-28">
                <Link
                  href={activeProject ? `/projects/${activeProject.slug}` : "/projects"}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-sand">
                    {visible.map((p) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={p.slug}
                        src={p.cover}
                        alt={`${p.name} — ${p.type} in ${p.location}`}
                        loading="lazy"
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          activeProject?.slug === p.slug
                            ? "scale-100 opacity-100"
                            : "scale-105 opacity-0"
                        }`}
                      />
                    ))}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

                    {/* Caption */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-8 text-background">
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-[0.24em] text-bronze">
                          {activeProject?.type}
                        </p>
                        <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">
                          {activeProject?.name}
                        </h3>
                        <p className="mt-2 max-w-sm text-sm text-background/75">
                          {activeProject?.concept}
                        </p>
                      </div>
                      <span className="flex shrink-0 items-center gap-3 text-[0.7rem] uppercase tracking-[0.2em] text-background/80">
                        {activeProject?.area}
                        <span className="flex h-11 w-11 items-center justify-center rounded-md bg-background text-foreground transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="mt-20 flex justify-center">
          <ActionButton href="/projects">View all projects</ActionButton>
        </div>
      </div>
    </section>
  );
}
