"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site-data";

/**
 * Scroll-driven services accordion. As the section scrolls, each row opens one
 * after another based on which is centred in the viewport. Clicking a row is a
 * manual override. Themed on paper/sand with bronze accents.
 */
export function ServicesAccordion() {
  const [open, setOpen] = useState(0);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let best: { index: number; ratio: number } | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset["index"]);
          if (!best || entry.intersectionRatio > best.ratio) {
            best = { index, ratio: entry.intersectionRatio };
          }
        }
        if (best) setOpen(best.index);
      },
      {
        // A row is "open" while it passes through the vertical middle band.
        rootMargin: "-45% 0px -45% 0px",
        threshold: [0, 0.5, 1],
      },
    );

    rowRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-background px-6 py-28 text-foreground md:px-12 md:py-40">
      <div className="mx-auto max-w-[1300px]">
        {/* Header */}
        <div className="text-center">
          <Reveal>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              · Services · Scope of work ·
            </p>
          </Reveal>
          <SplitLines
            lines={["Everything under one roof."]}
            className="mt-6"
            lineClassName="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl"
          />
        </div>

        {/* Accordion */}
        <div className="mt-16 border-t border-border">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <div
                key={s.n}
                data-index={i}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className="border-b border-border"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`group grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 px-2 text-left transition-colors duration-500 md:gap-6 md:px-4 ${
                    isOpen ? "bg-sand py-6 md:py-7" : "py-5 hover:bg-sand/50 md:py-6"
                  }`}
                >
                  <span className="font-display text-xs tracking-[0.1em] text-bronze md:text-sm">
                    {s.n} /
                  </span>
                  <span className="font-display text-xl font-semibold leading-tight md:text-4xl">
                    {s.title}
                  </span>
                  <span className="text-foreground/70 transition-transform duration-500 group-hover:text-foreground">
                    {isOpen ? (
                      <X className="h-5 w-5" strokeWidth={1.5} />
                    ) : (
                      <Plus className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90" strokeWidth={1.5} />
                    )}
                  </span>
                </button>

                {/* Expanding panel */}
                <div
                  className={`overflow-hidden bg-sand transition-[max-height,opacity] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div>
                    <div className="grid gap-8 px-2 pb-9 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:px-4">
                      <div className="max-w-md pl-0 md:pl-[calc(2rem+2ch)]">
                        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                          {s.body}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-border bg-background px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] text-foreground/70"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg md:aspect-[4/3] md:w-72 lg:w-96">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={s.image}
                          alt={s.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
