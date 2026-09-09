"use client";

import { useState, type ComponentType } from "react";
import { MessagesSquare, Lightbulb, PencilRuler, Box, Hammer, KeyRound } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { process } from "@/lib/site-data";

/**
 * Real, meaningful icon per process step (lucide-react). Rendered with
 * currentColor so they invert automatically on the dark active card.
 *   01 Consultation      — conversation / listening
 *   02 Concept           — idea / direction
 *   03 Design Development — drawing, layouts, detailing
 *   04 3D Visualization   — 3D render / walkthrough
 *   05 Execution          — build / site work
 *   06 Final Reveal       — handover / move-in keys
 */
const icons: ComponentType<{ className?: string; strokeWidth?: number }>[] = [
  MessagesSquare,
  Lightbulb,
  PencilRuler,
  Box,
  Hammer,
  KeyRound,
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
