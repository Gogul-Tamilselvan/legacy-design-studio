"use client";

import { useRef, useState, type ComponentType } from "react";
import { Handshake, Lightbulb, DraftingCompass, Boxes, HardHat, KeyRound, ArrowLeft, ArrowRight } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { process } from "@/lib/site-data";

/**
 * Interior-design / construction icon per process step (lucide-react).
 * Rendered with currentColor so they invert on the dark active card.
 *   01 Consultation       — client meeting / handshake
 *   02 Concept            — idea / direction
 *   03 Design Development — drafting / layouts
 *   04 3D Visualization   — 3D model / massing
 *   05 Execution          — construction / site work
 *   06 Final Reveal       — handover / move-in keys
 */
const icons: ComponentType<{ className?: string; strokeWidth?: number }>[] = [
  Handshake,
  Lightbulb,
  DraftingCompass,
  Boxes,
  HardHat,
  KeyRound,
];

export function Process() {
  // The card the pointer/focus is on. Defaults to the second card so the
  // section reads with an active state on load, matching the reference.
  const [active, setActive] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);

  // Scroll the card row by roughly one card width in either direction.
  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.6, 280);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section
      id="process"
      className="flex min-h-screen flex-col justify-center bg-background px-6 py-20 text-foreground md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Header */}
        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-16">
          <Reveal>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              [ Our Process ]
            </p>
          </Reveal>
          <div className="flex items-start justify-between gap-6">
            <SplitLines
              lines={["Our interior design", "journey."]}
              lineClassName="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.01em] md:text-6xl"
            />
            {/* Prev / next arrows */}
            <div className="mt-1 flex shrink-0 items-center gap-2">
              <button
                onClick={() => scrollBy(-1)}
                aria-label="Previous stages"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-bronze hover:text-bronze"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                onClick={() => scrollBy(1)}
                aria-label="Next stages"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 hover:border-bronze hover:text-bronze"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive card row — shows 4 cards; the rest scroll horizontally */}
        <div
          ref={trackRef}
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
                    {(() => {
                      const Icon = icons[i]!;
                      return (
                        <Icon
                          className={`h-14 w-14 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive ? "scale-110 text-background" : "text-foreground/70 group-hover:scale-105"
                          }`}
                          strokeWidth={1.25}
                        />
                      );
                    })()}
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
