"use client";

import { useState, type ReactNode } from "react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { process } from "@/lib/site-data";

/**
 * Distinct line-icon per process step. Drawn with currentColor so they invert
 * automatically on the dark cards.
 */
const icons: ReactNode[] = [
  // 01 Consultation — concentric conversation rings
  <svg key="i0" viewBox="0 0 64 64" fill="none" className="h-full w-full">
    <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1" opacity="0.55" />
    <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1" opacity="0.3" />
  </svg>,
  // 02 Concept — overlapping frames / idea
  <svg key="i1" viewBox="0 0 64 64" fill="none" className="h-full w-full">
    <rect x="14" y="18" width="26" height="26" stroke="currentColor" strokeWidth="1.25" />
    <rect x="24" y="26" width="26" height="26" stroke="currentColor" strokeWidth="1" opacity="0.5" />
  </svg>,
  // 03 Design Development — layered plan lines
  <svg key="i2" viewBox="0 0 64 64" fill="none" className="h-full w-full">
    <path d="M12 40 L32 20 L52 40" stroke="currentColor" strokeWidth="1.25" />
    <path d="M18 44 H46" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <path d="M22 50 H42" stroke="currentColor" strokeWidth="1" opacity="0.35" />
  </svg>,
  // 04 3D Visualization — isometric cube
  <svg key="i3" viewBox="0 0 64 64" fill="none" className="h-full w-full">
    <path d="M32 14 L50 24 V44 L32 54 L14 44 V24 Z" stroke="currentColor" strokeWidth="1.25" />
    <path d="M32 14 V34 M32 34 L50 24 M32 34 L14 24" stroke="currentColor" strokeWidth="1" opacity="0.55" />
  </svg>,
  // 05 Execution — build grid / checkerboard
  <svg key="i4" viewBox="0 0 64 64" fill="none" className="h-full w-full">
    <rect x="16" y="16" width="10" height="10" fill="currentColor" />
    <rect x="38" y="16" width="10" height="10" stroke="currentColor" strokeWidth="1" />
    <rect x="16" y="38" width="10" height="10" stroke="currentColor" strokeWidth="1" />
    <rect x="38" y="38" width="10" height="10" fill="currentColor" />
    <rect x="27" y="27" width="10" height="10" stroke="currentColor" strokeWidth="1" opacity="0.6" />
  </svg>,
  // 06 Final Reveal — opening doorway / arch
  <svg key="i5" viewBox="0 0 64 64" fill="none" className="h-full w-full">
    <path d="M20 50 V26 a12 12 0 0 1 24 0 V50" stroke="currentColor" strokeWidth="1.25" />
    <path d="M32 50 V16" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    <path d="M20 50 H44" stroke="currentColor" strokeWidth="1.25" />
  </svg>,
];

export function Process() {
  // The card the pointer/focus is on. Defaults to the second card so the
  // section reads with an active state on load, matching the reference.
  const [active, setActive] = useState(1);

  return (
    <section id="process" className="bg-background px-6 py-24 text-foreground md:px-12 md:py-32">
      <div className="mx-auto max-w-[1300px]">
        {/* Header */}
        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-16">
          <Reveal>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              [ Our Process ]
            </p>
          </Reveal>
          <SplitLines
            lines={["Our interior design", "journey"]}
            lineClassName="font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[-0.01em] md:text-6xl"
          />
        </div>

        {/* Interactive card row — shows 4 cards; the rest scroll horizontally */}
        <div
          className="no-scrollbar -mx-6 mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:px-0"
          onMouseLeave={() => setActive(1)}
        >
          {process.map((p, i) => {
            const isActive = active === i;
            return (
              <Reveal
                key={p.n}
                delay={i * 0.06}
                className="w-[75%] flex-none snap-start sm:w-[45%] lg:w-[calc((100%-3rem)/4)]"
              >
                <article
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  tabIndex={0}
                  className={`group flex h-[340px] flex-col justify-between rounded-2xl border p-6 outline-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:h-[360px] ${
                    isActive
                      ? "-translate-y-1 border-ink bg-ink text-background shadow-[var(--shadow-soft)]"
                      : "border-border bg-sand text-foreground hover:-translate-y-1"
                  }`}
                >
                  {/* Top — number + title */}
                  <header>
                    <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">
                      {p.n}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold uppercase leading-tight tracking-[0.02em]">
                      {p.title}
                    </h3>
                  </header>

                  {/* Middle — icon */}
                  <div className="flex flex-1 items-center justify-center py-6">
                    <div
                      className={`h-16 w-16 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? "scale-110 text-background" : "text-foreground/70 group-hover:scale-105"
                      }`}
                    >
                      {icons[i]}
                    </div>
                  </div>

                  {/* Bottom — description */}
                  <p
                    className={`text-[0.8rem] leading-relaxed ${
                      isActive ? "text-background/75" : "text-muted-foreground"
                    }`}
                  >
                    {p.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-4 text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">
          Scroll to see all six stages →
        </p>
      </div>
    </section>
  );
}
