"use client";

import { Reveal } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { images, studio } from "@/lib/site-data";

const expertise = [
  "Space planning & spatial flow",
  "Material and finish curation",
  "Lighting design",
  "Bespoke joinery detailing",
  "3D visualization",
  "Turnkey execution",
];

// Signature credentials shown as an inline meta rail beside the intro.
const credentials = [
  { k: "Qualification", v: "Master's in Interior Design" },
  { k: "Experience", v: "30+ years" },
  { k: "Based in", v: "Coimbatore, India" },
];

export function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col justify-center bg-background px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Section header */}
        <div className="flex items-end justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">01</span>
            <p className="eyebrow">About the designer</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">
            {studio.designer} — {studio.title.split("|")[0]?.trim()}
          </p>
        </div>

        {/* Statement headline */}
        <SplitLines
          lines={["I do not decorate rooms", "I design the way you live."]}
          className="mt-12 max-w-5xl"
          lineClassName="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.01em] md:text-6xl"
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.82fr_1fr] lg:gap-20 md:mt-16">
          {/* Portrait — framed anchor */}
          <div className="relative lg:sticky lg:top-28">
            <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                data-about-img
                src={images.portraitAadesh}
                alt="Portrait of Aadesh, founder and interior designer of Aadesh & Associates"
                width={1024}
                height={1280}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-end p-4 sm:p-6 md:p-8">
                <div className="inline-flex flex-col items-end rounded-2xl border border-white/25 bg-black/65 px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-xl backdrop-saturate-150">
                  <p className="font-display text-xl font-semibold leading-none text-white drop-shadow-sm md:text-2xl">
                    {studio.designer}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#d9a57a]">
                      {studio.designerRole}
                    </p>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d9a57a] animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content column */}
          <div className="flex flex-col justify-center">
            <Reveal y={20}>
              <p className="max-w-xl text-lg leading-relaxed text-foreground/90 md:text-xl">
                With over 30 years of experience in interior design, I founded Aadesh &amp; Associates out of a passion
                for creating beautiful, functional and timeless interiors.
              </p>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
                My work has been built on creativity, trust and a deep understanding of my clients&apos; needs — designing
                spaces from their perspective and turning their ideas into interiors they truly love.
              </p>
            </Reveal>

            {/* Credential rail */}
            <Reveal className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8" items stagger={0.06}>
              {credentials.map((c) => (
                <div key={c.k}>
                  <p className="text-[0.6rem] uppercase tracking-[0.24em] text-bronze">{c.k}</p>
                  <p className="mt-2 text-sm font-medium leading-snug text-foreground">{c.v}</p>
                </div>
              ))}
            </Reveal>

            {/* Expertise — numbered spec list */}
            <div className="mt-10 border-t border-border pt-8">
              <p className="eyebrow">Areas of expertise</p>
              <Reveal className="mt-6 grid gap-x-10 sm:grid-cols-2" items stagger={0.05}>
                {expertise.map((s, i) => (
                  <div
                    key={s}
                    className="group flex items-baseline gap-4 border-b border-border/60 py-3"
                  >
                    <span className="tabular text-[0.7rem] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[0.9rem] text-foreground/85 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground">
                      {s}
                    </span>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
