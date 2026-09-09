"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { achievements, credentialGroups } from "@/lib/site-data";

export function Achievements() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initMotion();
      const nodes = gsap.utils.toArray<HTMLElement>("[data-count]");
      nodes.forEach((node) => {
        const target = Number(node.dataset["count"]);
        if (prefersReducedMotion()) {
          node.textContent = String(target);
          return;
        }
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 88%", once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(obj.v));
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="achievements"
      className="bg-background px-6 py-24 text-foreground md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-[1300px]">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Achievements & Credentials</p>
            <SplitLines
              lines={["Three decades of", "recognised craft"]}
              className="mt-5"
              lineClassName="font-display text-4xl font-semibold leading-[1.06] md:text-6xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Qualifications, certifications and awards behind every space we deliver — measured in
            experience, not promises.
          </p>
        </div>

        {/* Animated counters — bordered cells, borders-only depth */}
        <Reveal
          items
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border lg:grid-cols-4"
        >
          {achievements.map((a) => (
            <div
              key={a.label}
              className="group flex flex-col justify-between gap-8 bg-background p-7 transition-colors duration-500 hover:bg-sand md:p-9"
            >
              <span className="h-px w-8 bg-bronze transition-all duration-500 group-hover:w-14" />
              <div>
                <p className="tabular font-display text-5xl font-semibold leading-none md:text-6xl">
                  <span data-count={a.value}>0</span>
                  <span className="text-bronze">{a.suffix}</span>
                </p>
                <p className="mt-4 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                  {a.label}
                </p>
              </div>
            </div>
          ))}
        </Reveal>

        {/* Credential groups — as considered blocks */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {credentialGroups.map((group, gi) => (
            <Reveal key={group.title}>
              <div className="group flex h-full flex-col border border-border bg-background p-7 transition-colors duration-500 hover:border-bronze md:p-9">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-bronze">
                    {group.title}
                  </h3>
                  <span className="font-display text-sm font-semibold text-bronze/40">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-7 space-y-5">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-4">
                      <span className="mt-2 h-px w-6 flex-none bg-bronze/60 transition-all duration-500 group-hover:w-9" />
                      <span className="text-sm leading-relaxed text-foreground/85">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
