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
      className="bg-sand px-6 py-16 text-foreground md:px-12 md:py-20"
    >
      <div className="mx-auto max-w-[1300px]">
        {/* Label pill */}
        <Reveal>
          <span className="inline-flex items-center rounded-full bg-muted px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-foreground/70">
            Testimonial
          </span>
        </Reveal>

        <SplitLines
          lines={["Happy Client Stories"]}
          className="mt-6"
          lineClassName="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl"
        />

        <div
          className="mt-10 grid items-center gap-10 md:mt-12 md:grid-cols-[minmax(0,280px)_1fr] md:gap-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Left — rotating circular badge with quote glyph */}
          <Reveal className="flex justify-center md:justify-start">
            <div className="relative h-48 w-48 md:h-52 md:w-52">
              <svg
                viewBox="0 0 200 200"
                className="h-full w-full animate-[spin_28s_linear_infinite] text-foreground/70"
                aria-hidden
              >
                <defs>
                  <path
                    id="testimonial-ring"
                    d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                    fill="none"
                  />
                </defs>
                <text className="fill-current text-[13px] font-semibold uppercase tracking-[0.35em]">
                  <textPath href="#testimonial-ring" startOffset="0%">
                    Testimonial · Trusted by clients ·
                  </textPath>
                </text>
              </svg>
              <span
                className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[7rem] font-semibold leading-none text-foreground"
                aria-hidden
              >
                &rdquo;
              </span>
            </div>
          </Reveal>

          {/* Right — quote + author + controls */}
          <div>
            <blockquote
              key={active.name}
              className="animate-[fadeInUp_0.7s_cubic-bezier(0.16,1,0.3,1)]"
            >
              <p className="max-w-2xl font-display text-2xl font-semibold leading-[1.35] tracking-[-0.01em] md:text-3xl">
                {active.quote}
              </p>
            </blockquote>

            <div className="mt-8 h-px w-full bg-border" />

            <div className="mt-6 flex items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="relative h-11 w-11 overflow-hidden rounded-full bg-muted grayscale">
                  <Image
                    src={active.avatar}
                    alt={active.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-foreground">{active.name}</p>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
