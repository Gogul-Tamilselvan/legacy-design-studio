"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { achievements } from "@/lib/site-data";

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
      className="flex min-h-screen flex-col justify-center bg-background px-6 py-20 text-foreground md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1300px]">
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

        {/* Award moment — photo + note */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="relative" y={18}>
            <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/award.webp"
                alt="Aadesh receiving an award on stage — a recognised interior design practice"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8">
                <div className="inline-flex flex-col rounded-2xl border border-white/25 bg-black/65 px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-xl backdrop-saturate-150">
                  <p className="font-display text-xl font-semibold leading-none text-white drop-shadow-sm md:text-2xl">
                    A recognised practice
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d9a57a] animate-pulse" />
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#d9a57a]">
                      Awarded for design excellence
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="flex flex-col justify-start pt-2 lg:pl-4" y={18}>
            <p className="font-display text-2xl font-semibold leading-snug text-ink md:text-3xl">
              Three decades of trusted work, recognised by clients and peers alike.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Behind every completed space is a reputation earned through quality, personalised design and a
              commitment to delivering on what was promised — the recognition that matters most coming from the
              clients who live and work in our interiors.
            </p>

            {/* Signature line — balances the column against the tall image */}
            <div className="mt-8 border-t border-border pt-6">
              <p className="font-display text-lg font-semibold italic leading-snug text-ink md:text-xl">
                &ldquo;Best Interior Designer — recognising excellence in design &amp; spaces.&rdquo;
              </p>
              <p className="mt-3 text-[0.6rem] uppercase tracking-[0.24em] text-bronze">
                Ideamax · Design Recognition
              </p>
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
