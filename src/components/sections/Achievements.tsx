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

        {/* Animated counters */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-12 lg:grid-cols-4 lg:gap-12">
          {achievements.map((a) => (
            <Reveal key={a.label}>
              <p className="font-display text-4xl font-semibold sm:text-5xl md:text-6xl">
                <span data-count={a.value}>0</span>
                <span className="text-bronze">{a.suffix}</span>
              </p>
              <p className="mt-4 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground md:text-xs">
                {a.label}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Credential groups */}
        <div className="mt-20 grid gap-12 border-t border-border pt-14 md:grid-cols-3 md:gap-14">
          {credentialGroups.map((group) => (
            <Reveal key={group.title} items className="space-y-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-bronze">
                {group.title}
              </h3>
              <ul className="space-y-5">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-2 h-px w-6 flex-none bg-bronze/60" />
                    <span className="text-sm leading-relaxed text-foreground/85">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
