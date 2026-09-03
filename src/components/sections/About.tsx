"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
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

export function About() {
  const ref = useRef<HTMLElement>(null);
  const years = new Date().getFullYear() - studio.founded;

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) return;
      gsap.to("[data-about-img]", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-background px-6 py-24 md:px-12 md:py-32"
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

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.78fr_1fr] lg:gap-20">
          {/* Portrait */}
          <div className="relative mb-16 lg:mb-0">
            {/* Bronze frame accent */}
            <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative overflow-hidden">
              <img
                data-about-img
                src={images.portraitAadesh}
                alt="Portrait of Aadesh, principal interior designer"
                width={1024}
                height={1280}
                loading="lazy"
                className="h-[52vh] min-h-[360px] w-full scale-110 object-cover lg:h-[72vh] lg:min-h-0"
              />
              {/* Name + role overlay, top right */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-end bg-gradient-to-b from-ink/55 to-transparent p-6 text-right">
                <div>
                  <p className="font-display text-xl font-semibold leading-none text-background md:text-2xl">
                    {studio.designer}
                  </p>
                  <p className="mt-2 text-[0.6rem] uppercase tracking-[0.24em] text-background/75">
                    Principal Designer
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
            <SplitLines
              lines={["I do not decorate rooms.", "I design the way you live."]}
              lineClassName="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.01em] md:text-5xl"
            />

            <Reveal className="mt-8 max-w-2xl" y={20}>
              <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">
                I grew up on construction sites, sketching rooms in the margins of my father&apos;s site register.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                After formal training and a short spatial-design residency in Milan, I returned to the family practice
                with a discipline rather than a style: plan the space first, choose finishes last, and never let an
                image win over how a room actually works. A good interior should be quiet on the first visit and
                rewarding on the hundredth — holding light well, ageing gracefully, and belonging unmistakably to the
                person who lives in it.
              </p>
            </Reveal>

            {/* Expertise */}
            <div className="mt-12 border-t border-border pt-10">
              <p className="eyebrow">Expertise</p>
              <Reveal
                className="mt-5 grid gap-x-10 sm:grid-cols-2 [&>*]:border-b [&>*]:border-border/70"
                items
                stagger={0.05}
              >
                {expertise.map((s) => (
                  <div
                    key={s}
                    className="group flex items-center gap-3 py-2.5 text-[0.85rem] text-foreground/85 transition-colors duration-500 hover:text-bronze"
                  >
                    <span className="h-px w-0 bg-bronze transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-6" />
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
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
