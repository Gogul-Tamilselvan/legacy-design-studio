"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { images, studio } from "@/lib/site-data";

const pillars = [
  {
    label: "Trust",
    body: "Two generations personally accountable for every site. You always speak to a principal, never a coordinator.",
  },
  {
    label: "Continuity",
    body: "The same craftsmen network we have worked with for two decades still executes our joinery, plaster and metalwork.",
  },
  {
    label: "Future growth",
    body: "Contemporary design thinking, 3D visualization and digital project management layered onto thirty years of site instinct.",
  },
];

export function LegacySection() {
  const ref = useRef<HTMLElement>(null);
  const now = new Date().getFullYear();
  const years = now - studio.founded;

  const eras = [
    {
      year: `${studio.founded}`,
      kicker: "The foundation",
      name: "Ramanathan Subramanian",
      role: "Founder & Managing Director",
      img: images.portraitFather,
      alt: "Ramanathan Subramanian, founder",
      body: "A carpenter, a measuring tape and a rented workshop in Teynampet. He built the practice one honest handover at a time — and the standard the studio still runs on.",
    },
    {
      year: "Today",
      kicker: "The future",
      name: studio.designer,
      role: "Principal Designer",
      img: images.portraitAadesh,
      alt: "Aadesh, principal designer",
      body: "The same discipline, a new vocabulary. Spatial planning, material curation and digital craft carry that instinct into the work of the next decade.",
    },
  ];

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) return;

      // Timeline spine draws in.
      gsap.fromTo(
        "[data-legacy-spine]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-legacy-timeline]", start: "top 70%", end: "bottom 60%", scrub: true },
        },
      );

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
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">03</span>
            <p className="eyebrow">Our legacy</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-background/50 sm:block">
            {studio.founded} — {now} · {years} years
          </p>
        </div>

        <SplitLines
          lines={["A practice handed down,", "not handed over."]}
          className="mt-12 max-w-3xl"
          lineClassName="font-display text-4xl font-semibold leading-[1.08] text-background md:text-6xl"
        />
        <Reveal className="mt-6 max-w-xl" y={18}>
          <p className="text-[0.95rem] leading-relaxed text-background/70">
            Aadesh Interiors is two generations of the same family working under one roof — the experience that built
            the foundation, and the vision now shaping what comes next.
          </p>
        </Reveal>

        {/* Generational timeline */}
        <div data-legacy-timeline className="relative mt-20">
          {/* Center spine (desktop) */}
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-background/12 md:block">
            <span data-legacy-spine className="absolute inset-0 block origin-top bg-bronze" />
          </div>

          <div className="flex flex-col gap-16 md:gap-28">
            {eras.map((e, i) => (
              <div
                key={e.year}
                className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <figure className="group relative overflow-hidden">
                  <img
                    src={e.img}
                    alt={e.alt}
                    width={1024}
                    height={1280}
                    loading="lazy"
                    className="h-[380px] w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 md:h-[520px]"
                  />
                  <span className="absolute left-5 top-5 font-display text-5xl font-semibold leading-none text-background/90 mix-blend-difference md:text-6xl">
                    {e.year}
                  </span>
                </figure>

                {/* Text */}
                <div className={i % 2 === 1 ? "md:pr-10 md:text-right" : "md:pl-10"}>
                  <p className="eyebrow">{e.kicker}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">{e.name}</h3>
                  <p className="mt-2 text-[0.7rem] uppercase tracking-[0.24em] text-bronze">{e.role}</p>
                  <p
                    className={`mt-5 text-[0.95rem] leading-relaxed text-background/70 ${
                      i % 2 === 1 ? "md:ml-auto" : ""
                    } max-w-md`}
                  >
                    {e.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Oversized backdrop word */}
        <div className="mt-24 overflow-hidden">
          <p
            data-legacy-word
            className="pointer-events-none whitespace-nowrap text-center font-display text-[5vw] leading-none text-background/[0.06]"
          >
            Experience × Vision × Design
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
      </div>
    </section>
  );
}
