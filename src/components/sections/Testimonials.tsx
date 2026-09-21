"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/lib/site-data";

const ROTATE_MS = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  }, []);

  // Auto-advance. Pausing on hover keeps reading comfortable.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, go]);

  const active = testimonials[index]!;

  return (
    <section
      id="testimonials"
      className="flex min-h-screen flex-col justify-center bg-sand px-6 py-24 text-foreground md:px-12 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Header row */}
        <div className="flex items-end justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">06</span>
            <p className="eyebrow">Testimonials</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">
            {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")} · Happy clients
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_0.42fr] lg:gap-20">
          {/* ── Left: the quote is the hero ─────────────────────────────── */}
          <div className="relative">
            {/* oversized quote mark accent positioned to the left of the headline */}
            <span
              aria-hidden
              className="pointer-events-none absolute -left-8 -top-6 select-none font-display text-[5.5rem] leading-none text-bronze/20 sm:-left-12 sm:-top-8 sm:text-[9rem] md:-left-[4.5rem] md:-top-10 md:text-[16rem]"
            >
              &ldquo;
            </span>

            <SplitLines
              lines={["Happy client", "stories."]}
              className="relative"
              lineClassName="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.01em] md:text-6xl"
            />

            <blockquote key={active.name} className="relative mt-12 animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)]">
              <p className="max-w-3xl font-display text-2xl font-medium leading-[1.4] tracking-[-0.01em] text-foreground/90 md:text-[2rem]">
                {active.quote}
              </p>

              <footer className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-7">
                <div className="flex items-center gap-4">
                  <span className="relative h-12 w-12 overflow-hidden rounded-full bg-muted grayscale">
                    <Image src={active.avatar} alt={active.name} fill sizes="48px" className="object-cover" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-foreground">{active.name}</p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.16em] text-bronze">{active.project}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{active.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => go(-1)}
                    aria-label="Previous testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-bronze hover:text-bronze"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Next testimonial"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-bronze hover:text-bronze"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* ── Right: client roster (also acts as navigation) ──────────── */}
          <Reveal className="lg:border-l lg:border-border lg:pl-16">
            <p className="eyebrow">Trusted by</p>
            <ul className="mt-6 divide-y divide-border">
              {testimonials.map((t, i) => {
                const isActive = i === index;
                return (
                  <li key={t.name}>
                    <button
                      onClick={() => setIndex(i)}
                      className="group flex w-full items-center gap-4 py-4 text-left"
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span
                        className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-muted grayscale transition-all duration-500 ${
                          isActive ? "ring-2 ring-bronze ring-offset-2 ring-offset-sand grayscale-0" : "opacity-70 group-hover:opacity-100"
                        }`}
                      >
                        <Image src={t.avatar} alt={t.name} fill sizes="44px" className="object-cover" />
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block truncate text-sm font-semibold transition-colors duration-300 ${
                            isActive ? "text-bronze" : "text-foreground group-hover:text-bronze"
                          }`}
                        >
                          {t.name}
                        </span>
                        <span className="block truncate text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
                          {t.project}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
