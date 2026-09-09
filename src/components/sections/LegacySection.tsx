"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { Reveal, RevealImage } from "@/components/Reveal";
import { studio, legacy, images } from "@/lib/site-data";

const pillars = [
  {
    label: "Trust",
    body: "A reputation earned over three decades — the trust of more than a thousand clients across Tamil Nadu.",
  },
  {
    label: "Quality",
    body: "Quality craftsmanship and personalised design on every project, delivered from the client's perspective.",
  },
  {
    label: "Client satisfaction",
    body: "Lasting relationships built on understanding what each client truly wants and delivering it, every time.",
  },
];

export function LegacySection() {
  const ref = useRef<HTMLElement>(null);
  const now = new Date().getFullYear();
  const years = now - studio.founded;

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) return;

      // Oversized word parallax — drifts to the left as you scroll down.
      gsap.fromTo(
        "[data-legacy-word]",
        { xPercent: 12 },
        {
          xPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink px-6 py-28 text-background md:px-12 md:py-40">
      <div className="mx-auto max-w-[1300px]">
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

        <SplitLines
          lines={["A passion for design,", "a lasting legacy."]}
          className="mt-12 max-w-3xl"
          lineClassName="font-display text-4xl font-semibold leading-[1.08] text-background md:text-6xl"
        />

        {/* Story + father & son image */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.95fr_1fr] lg:items-center lg:gap-20">
          {/* Father & son together */}
          <Reveal className="relative" y={18}>
            {/* bronze frame accent */}
            <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/50 md:block" />
            <div className="relative">
              <RevealImage
                src={images.legacyDuo}
                alt="Aadesh with his father in the studio — two generations of Aadesh & Associates"
                width={1280}
                height={960}
                className="aspect-[4/3] w-full"
              />
              {/* caption overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent p-6">
                <div>
                  <p className="font-display text-lg font-semibold leading-none text-background md:text-xl">
                    Two generations, one studio
                  </p>
                  <p className="mt-2 text-[0.6rem] uppercase tracking-[0.24em] text-background/75">
                    Experience × Vision × Design
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story text */}
          <Reveal className="space-y-6" y={18}>
            <p className="text-lg leading-relaxed text-background/85 md:text-xl">{legacy.body[0]}</p>
            <p className="text-[0.95rem] leading-relaxed text-background/70">{legacy.body[1]}</p>
            <p className="text-[0.95rem] leading-relaxed text-background/70">{legacy.body[2]}</p>

            {/* Stats */}
            <div className="grid gap-px overflow-hidden border border-background/12 bg-background/12 pt-px sm:grid-cols-3">
              {legacy.stats.map((s) => (
                <div key={s.k} className="bg-ink px-6 py-6">
                  <span className="tabular block font-display text-3xl font-semibold text-background md:text-4xl">
                    {s.v}
                  </span>
                  <span className="mt-2 block text-[0.6rem] uppercase tracking-[0.24em] text-background/60">
                    {s.k}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Oversized backdrop word */}
        <div className="mt-24 overflow-hidden">
          <p
            data-legacy-word
            className="pointer-events-none whitespace-nowrap text-center font-display text-[5vw] leading-none text-background/[0.06]"
          >
            Creativity × Functionality × Timeless Elegance
          </p>
        </div>

        {/* Pillars */}
        <Reveal
          className="mt-4 grid gap-px overflow-hidden border border-background/12 bg-background/12 md:grid-cols-3"
          items
        >
          {pillars.map((p) => (
            <div
              key={p.label}
              className="group bg-ink p-8 transition-colors duration-500 hover:bg-charcoal md:p-10"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-bronze transition-all duration-500 group-hover:w-10" />
                <p className="eyebrow">{p.label}</p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-background/70">{p.body}</p>
            </div>
          ))}
        </Reveal>

        {/* Strapline */}
        <p className="mt-16 border-t border-background/12 pt-10 text-center font-display text-xl font-semibold italic text-bronze md:text-2xl">
          {legacy.strapline}
        </p>
      </div>
    </section>
  );
}