"use client";

import { lazy, Suspense } from "react";
import Image from "next/image";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { ClientOnly } from "@/components/ClientOnly";
import { prefersReducedMotion, isCoarseOrSmall } from "@/lib/motion";

const AmbientDust = lazy(() => import("@/components/three/AmbientDust"));

const pillars = ["Functionality", "Aesthetics", "Comfort", "Personal Identity"];

/**
 * Full-bleed philosophy panel with corner "+" registration marks, the studio
 * logo and a large centred statement — set on a deep ink (#3D3229) background.
 */
export function DesignPhilosophy() {
  return (
    <section
      id="design-philosophy"
      className="relative overflow-hidden bg-ink px-6 py-20 text-background md:px-12 md:py-28"
    >
      {/* Soft glow to lift the centre of the panel off the dark ground */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,rgba(242,237,231,0.08),transparent_55%)]" />

      {/* Atmospheric 3D dust — capable devices only, purely ambient */}
      <ClientOnly>
        {!isCoarseOrSmall() && !prefersReducedMotion() && (
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <Suspense fallback={null}>
              <AmbientDust />
            </Suspense>
          </div>
        )}
      </ClientOnly>

      {/* Corner registration marks */}
      {(
        [
          "left-5 top-5 md:left-8 md:top-8",
          "right-5 top-5 md:right-8 md:top-8",
          "left-5 bottom-5 md:left-8 md:bottom-8",
          "right-5 bottom-5 md:right-8 md:bottom-8",
        ] as const
      ).map((pos) => (
        <span
          key={pos}
          aria-hidden
          className={`pointer-events-none absolute font-light leading-none text-background/40 ${pos}`}
        >
          +
        </span>
      ))}
      {/* Mid-edge marks, matching the reference layout */}
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 font-light leading-none text-background/40 md:top-8">
        +
      </span>
      <span aria-hidden className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 font-light leading-none text-background/40 md:left-8">
        +
      </span>
      <span aria-hidden className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 font-light leading-none text-background/40 md:right-8">
        +
      </span>

      <div className="relative mx-auto max-w-4xl text-center">
        {/* Studio logo — inverted so the dark artwork reads on the ink ground */}
        <Reveal className="flex justify-center">
          <Image
            src="/logo.webp"
            alt="Aadesh & Associates"
            width={2200}
            height={520}
            className="h-14 w-auto [filter:brightness(0)_invert(1)] md:h-16"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-background/60">
            [ Our Philosophy ]
          </p>
        </Reveal>

        <SplitLines
          lines={["Where every detail matters", "and every space has a soul."]}
          className="mt-8"
          lineClassName="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.01em] text-background md:text-6xl"
        />

        <Reveal delay={0.15}>
          <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed text-background/70 md:text-lg">
            Every space is designed around your lifestyle, personality and requirements — balancing
            function with beauty, and comfort with a timeless aesthetic that still feels right years
            from now.
          </p>
        </Reveal>

        {/* Four pillars */}
        <Reveal items className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          {pillars.map((p, i) => (
            <span key={p} className="flex items-center gap-6">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-background/75">
                {p}
              </span>
              {i < pillars.length - 1 && (
                <span aria-hidden className="hidden h-1 w-1 rounded-full bg-bronze sm:block" />
              )}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
