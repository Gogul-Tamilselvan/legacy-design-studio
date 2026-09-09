"use client";

import { Reveal } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { images, studio, founder } from "@/lib/site-data";

const expertise = [
  "Space planning & spatial flow",
  "Material and finish curation",
  "Lighting design",
  "Bespoke joinery detailing",
  "3D visualization",
  "Turnkey execution",
];

const facts = [
  { k: "Qualification", v: "Master's in Interior Design" },
  { k: "Experience", v: "30+ years" },
  { k: "Based in", v: "Coimbatore, India" },
];

export function About() {
  const years = new Date().getFullYear() - studio.founded;

  return (
    <section id="about" className="relative bg-background px-6 py-24 md:px-12 md:py-32">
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

        {/* Full-width statement headline */}
        <SplitLines
          lines={["I do not decorate rooms —", "I design the way you live."]}
          className="mt-12 max-w-5xl"
          lineClassName="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.01em] md:text-6xl"
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.82fr_1fr] lg:gap-20">
          {/* Portrait */}
          <div className="relative mb-16 lg:mb-0 lg:sticky lg:top-24">
            {/* Bronze frame accent */}
            <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative overflow-hidden">
              <img
                data-about-img
                src={images.portraitAadesh}
                alt="Portrait of Aadesh, founder and interior designer of Aadesh & Associates"
                width={1024}
                height={1280}
                loading="lazy"
                className="h-[52vh] min-h-[360px] w-full object-cover object-top lg:h-[72vh] lg:min-h-0"
              />
              {/* Name plate */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-end bg-gradient-to-t from-ink/75 via-ink/20 to-transparent p-6 text-right">
                <div>
                  <p className="font-display text-xl font-semibold leading-none text-background md:text-2xl">
                    {studio.designer}
                  </p>
                  <p className="mt-2 text-[0.6rem] uppercase tracking-[0.24em] text-background/75">
                    {studio.designerRole}
                  </p>
                </div>
              </div>
            </div>
            {/* Experience badge */}
            <div className="absolute -bottom-6 left-5 flex items-center gap-4 border border-border bg-background px-6 py-5 shadow-[var(--shadow-soft)]">
              <p className="font-display text-5xl font-semibold leading-none text-foreground">{years}</p>
              <div className="h-10 w-px bg-bronze/60" />
              <p className="max-w-[6rem] text-[0.62rem] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
                Years shaping interiors
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <Reveal className="max-w-2xl" y={20}>
              <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">
                With over 30 years of experience in interior design, I founded Aadesh &amp; Associates out of a passion
                for creating beautiful, functional and timeless interiors.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                Over the years, my work has been built on creativity, trust, attention to detail and a deep
                understanding of my clients&apos; needs. My greatest strength is designing spaces from the client&apos;s
                perspective — understanding their wishes and turning their ideas into interiors they truly love. With
                three decades of experience, I continue to bring a combination of experience, creativity and personal
                involvement to every project.
              </p>
            </Reveal>

            {/* Quick facts */}
            <Reveal
              className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-3"
              items
            >
              {facts.map((f) => (
                <div key={f.k} className="bg-background px-5 py-5">
                  <p className="eyebrow">{f.k}</p>
                  <p className="mt-2 text-sm font-medium leading-snug text-foreground">{f.v}</p>
                </div>
              ))}
            </Reveal>

            {/* Signature ethos */}
            <Reveal className="mt-10" y={16}>
              <blockquote className="border-l-2 border-bronze pl-6">
                <p className="font-display text-xl font-semibold italic leading-snug text-foreground md:text-2xl">
                  &ldquo;{founder.quote}&rdquo;
                </p>
              </blockquote>
            </Reveal>

            {/* Expertise */}
            <div className="mt-12 border-t border-border pt-10">
              <p className="eyebrow">Areas of expertise</p>
              <Reveal className="mt-6 flex flex-wrap gap-3" items stagger={0.05}>
                {expertise.map((s) => (
                  <span
                    key={s}
                    className="group inline-flex items-center gap-2.5 border border-border bg-sand/60 px-4 py-2.5 text-[0.82rem] text-foreground/85 transition-colors duration-500 hover:border-bronze hover:text-bronze"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-bronze/50 transition-colors duration-500 group-hover:bg-bronze" />
                    {s}
                  </span>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
