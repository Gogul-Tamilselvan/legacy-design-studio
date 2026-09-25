"use client";

import { useRef } from "react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal, RevealImage } from "@/components/Reveal";
import { studio, legacy, images } from "@/lib/site-data";

// Three quiet value lines — the studio's reputation distilled, shown as a
// numbered ledger rather than competing cards.
const values = [
  { label: "Trust", body: "Earned over three decades — the confidence of more than a thousand clients." },
  { label: "Quality", body: "Personalised design and craftsmanship on every project, from the client's view." },
  { label: "Satisfaction", body: "Lasting relationships built on delivering exactly what each client wanted." },
];

export function LegacySection() {
  const ref = useRef<HTMLElement>(null);
  const now = new Date().getFullYear();
  const years = now - studio.founded;

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-ink px-6 py-20 text-background md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Header */}
        <div className="flex items-end justify-between gap-6 border-b border-background/15 pb-8">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">02</span>
            <p className="eyebrow">Our legacy</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-background/50 sm:block">
            {studio.founded} — {now} · {years} years
          </p>
        </div>

        {/* Editorial spread: portrait anchors the left, story leads the right */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch lg:gap-20 md:mt-16">
          {/* Portrait — the emotional anchor */}
          <Reveal className="relative" y={18}>
            <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative h-full min-h-[420px] overflow-hidden">
              <RevealImage
                src={images.legacyDuo}
                alt="Aadesh with his father in the studio — two generations of Aadesh & Associates"
                width={1280}
                height={1600}
                className="h-full w-full"
                imgClassName="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8">
                <div className="inline-flex flex-col rounded-2xl border border-white/25 bg-black/65 px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-xl backdrop-saturate-150">
                  <p className="font-display text-xl font-semibold leading-none text-white drop-shadow-sm md:text-2xl">
                    Two generations, one studio
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d9a57a] animate-pulse" />
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#d9a57a]">
                      Experience · Vision · Design
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Narrative + ledger */}
          <div className="flex flex-col justify-center">
            <SplitLines
              lines={["A passion for design,", "a lasting legacy."]}
              lineClassName="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.01em] text-background md:text-5xl"
            />

            <Reveal className="mt-8 space-y-5" y={18}>
              <p className="text-lg leading-relaxed text-background/85 md:text-xl">{legacy.body[0]}</p>
              <p className="text-[0.95rem] leading-relaxed text-background/65">{legacy.body[2]}</p>
            </Reveal>

            {/* Stat ledger — a quiet baseline row, not competing boxes */}
            <Reveal className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-background/15 pt-8" items>
              {legacy.stats.map((s) => (
                <div key={s.k}>
                  <span className="tabular block font-display text-3xl font-semibold leading-none text-background md:text-4xl">
                    {s.v}
                  </span>
                  <span className="mt-2 block text-[0.6rem] uppercase tracking-[0.24em] text-background/55">
                    {s.k}
                  </span>
                </div>
              ))}
            </Reveal>

            {/* Values — three quiet lines, bronze rule as the only accent */}
            <Reveal className="mt-10 space-y-5 border-t border-background/15 pt-8" items stagger={0.06}>
              {values.map((v) => (
                <div key={v.label} className="group flex items-baseline gap-5">
                  <span className="w-28 shrink-0 text-[0.68rem] uppercase tracking-[0.22em] text-bronze">
                    {v.label}
                  </span>
                  <span className="h-px w-6 shrink-0 translate-y-[-3px] bg-bronze/40 transition-all duration-500 group-hover:w-10" />
                  <p className="text-sm leading-relaxed text-background/70">{v.body}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
