"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { ActionButton } from "@/components/ActionButton";
import { services, process, vision, mission } from "@/lib/site-data";

// Group the disciplines into named bands so the page reads as a
// structured capability index rather than a flat list.
const bands = [
  { id: "design", label: "Design", range: [0, 4] },
  { id: "technical", label: "Technical", range: [4, 8] },
  { id: "delivery", label: "Delivery", range: [8, 10] },
] as const;

export function ServicesIndex() {
  // Slug of the row being hovered — drives the floating image preview.
  const [preview, setPreview] = useState<string | null>(null);
  const active = preview ? services.find((s) => s.slug === preview) : null;

  return (
    <main className="bg-paper">
      {/* ── Header: manifesto + capability count ─────────────────── */}
      <header className="border-b border-border px-6 pb-16 pt-36 md:px-12 md:pb-20 md:pt-48">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
            <span className="text-bronze">Capabilities</span>
            <span className="tabular">{services.length} disciplines · 1 accountable team</span>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <SplitLines
              lines={["Everything a", "space needs,", "under one roof."]}
              lineClassName="font-display text-[clamp(2.25rem,11vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.02em] md:text-[6.5vw] md:leading-[0.94]"
            />
            <Reveal delay={0.2} y={20}>
              <p className="max-w-md text-base leading-relaxed text-foreground/80">
                Every commission is delivered end-to-end by one accountable studio. We take a space from first
                conversation to final styling without handing you off to anyone else.
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* ── Capability directory (banded, numbered spec table) ───── */}
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1300px]">
          {/* Floating image preview follows the hovered row (desktop only). */}
          <div className="relative">
            <div
              aria-hidden
              className={`pointer-events-none fixed right-[6vw] top-1/2 z-20 hidden aspect-[4/5] w-[min(24vw,320px)] -translate-y-1/2 overflow-hidden transition-opacity duration-500 lg:block ${
                active ? "opacity-100" : "opacity-0"
              }`}
            >
              {services.map((s) => (
                <Image
                  key={s.slug}
                  src={s.image}
                  alt=""
                  fill
                  sizes="320px"
                  className={`object-cover transition-opacity duration-500 ${
                    active?.slug === s.slug ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="veil absolute inset-0" />
            </div>

            {bands.map((band) => {
              const items = services.slice(band.range[0], band.range[1]);
              return (
                <div
                  key={band.id}
                  className="grid gap-8 border-t border-border py-10 md:grid-cols-[0.28fr_1fr] md:gap-16 md:py-14"
                >
                  {/* Sticky band label */}
                  <div className="md:sticky md:top-28 md:self-start">
                    <p className="eyebrow">{band.label}</p>
                    <p className="tabular mt-2 text-[0.7rem] text-muted-foreground">
                      {String(items.length).padStart(2, "0")} services
                    </p>
                  </div>

                  {/* Rows */}
                  <div onMouseLeave={() => setPreview(null)}>
                    {items.map((s) => (
                      <Link
                        key={s.n}
                        href={`/services/${s.slug}`}
                        onMouseEnter={() => setPreview(s.slug)}
                        onFocus={() => setPreview(s.slug)}
                        onBlur={() => setPreview(null)}
                        className="group grid w-full grid-cols-[auto_1fr] items-start gap-6 border-b border-border/70 py-6 text-left transition-colors duration-500 last:border-b-0 hover:border-bronze/40"
                      >
                        <span className="tabular font-display text-lg text-bronze">{s.n}</span>
                        <span>
                          <span className="flex items-baseline justify-between gap-4">
                            <span className="font-display text-2xl font-semibold leading-tight transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                              {s.title}
                            </span>
                            <span
                              aria-hidden
                              className="shrink-0 text-bronze opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 sm:block"
                            >
                              →
                            </span>
                          </span>
                          <span
                            className={`block max-w-2xl overflow-hidden text-sm leading-relaxed text-muted-foreground transition-all duration-500 ${
                              preview === s.slug ? "mt-3 max-h-24 opacity-100" : "max-h-0 opacity-0"
                            }`}
                          >
                            {s.body}
                          </span>
                          <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                            {s.tags.map((t) => (
                              <span key={t} className="text-[0.62rem] uppercase tracking-[0.22em] text-clay">
                                {t}
                              </span>
                            ))}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Vision & Mission ─────────────────────────────────────── */}
      <section className="border-t border-border bg-sand px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex items-baseline gap-5 border-b border-ink/15 pb-5">
            <span className="font-display text-2xl font-semibold text-bronze">01</span>
            <p className="eyebrow">What drives the work</p>
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <p className="eyebrow">Vision</p>
              <p className="mt-6 font-display text-2xl font-semibold leading-[1.35] tracking-[-0.01em] text-ink md:text-3xl">
                {vision}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">Mission</p>
              <p className="mt-6 text-lg leading-relaxed text-foreground/85 md:text-xl">{mission}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Process ledger (dark, 6 stepped stages) ──────────────── */}
      <section className="bg-ink px-6 py-24 text-background md:px-12 md:py-36">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex items-end justify-between gap-6 border-b border-background/15 pb-8">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-2xl font-semibold text-bronze">02</span>
              <p className="eyebrow">The process</p>
            </div>
            <p className="hidden text-[0.68rem] uppercase tracking-[0.24em] text-background/50 sm:block">
              Six stages · every project
            </p>
          </div>

          <SplitLines
            lines={["From first plan", "to final handover."]}
            className="mt-12 max-w-3xl"
            lineClassName="font-display text-4xl font-semibold leading-[1.08] text-background md:text-6xl"
          />

          <div className="mt-16 border-t border-background/12">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.04}>
                <div className="group grid items-baseline gap-4 border-b border-background/12 py-8 md:grid-cols-[auto_0.3fr_1fr] md:gap-10 md:py-10">
                  <span className="tabular font-display text-4xl font-semibold leading-none text-background/25 transition-colors duration-500 group-hover:text-bronze md:text-6xl">
                    {p.n}
                  </span>
                  <h3 className="font-display text-2xl font-semibold md:text-3xl">{p.title}</h3>
                  <p className="max-w-xl text-[0.95rem] leading-relaxed text-background/70">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <p className="max-w-md text-lg leading-relaxed text-background/80">
              One contract, one team, one point of accountability — from demolition to the day you move in.
            </p>
            <ActionButton href="/contact" tone="invert">
              Start your project
            </ActionButton>
          </div>
        </div>
      </section>
    </main>
  );
}
