"use client";

import { lazy, Suspense, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { gsap, initMotion, prefersReducedMotion, isCoarseOrSmall } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { ActionButton } from "@/components/ActionButton";
import { ClientOnly } from "@/components/ClientOnly";
import { studio, images } from "@/lib/site-data";

// R3F hero scene — client-only, code-split so it never blocks first paint.
const HeroScene = lazy(() => import("@/components/three/HeroScene"));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Live scroll progress (0→1) through the hero, fed to the WebGL scene.
  const scroll = useRef(0);

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-hero-fade]",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.9, stagger: 0.12, ease: "power3.out" },
      );
      gsap.fromTo(
        "[data-hero-portrait]",
        { opacity: 0, clipPath: "inset(100% 0 0 0)", scale: 1.1 },
        { opacity: 1, clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.6, delay: 1.1, ease: "power4.out" },
      );
      // Subtle depth: as the next section slides up over the pinned hero,
      // ease the hero content back so it feels like it recedes behind it.
      gsap.to("[data-hero-content]", {
        yPercent: 10,
        opacity: 0.35,
        scale: 0.97,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
      // Feed scroll progress to the WebGL scene (receding depth + darken).
      gsap.to(scroll, {
        current: 1,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  // 3D scene only where it makes sense: not on coarse/small screens and not
  // when the user prefers reduced motion.
  const enable3d = () => !isCoarseOrSmall() && !prefersReducedMotion();

  return (
    <section
      ref={ref}
      className="sticky top-0 z-0 h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink"
    >
      {/* Backdrop. Static interior photo is the base layer (instant paint,
          and the fallback for mobile / reduced-motion). On capable devices an
          animated WebGL scene fades in on top of it. */}
      <div className="absolute inset-0">
        {/* base still image — always present */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${images.heroInterior})` }}
        />
        {/* animated 3D scene, layered over the still on md+ capable devices */}
        <ClientOnly>
          {enable3d() && (
            <div className="absolute inset-0 hidden md:block motion-safe:animate-[fadeInUp_1.4s_ease-out]">
              <Suspense fallback={null}>
                <HeroScene scroll={scroll} />
              </Suspense>
            </div>
          )}
        </ClientOnly>
      </div>
      {/* readability scrim over the fixed images */}
      <div className="absolute inset-0 bg-ink/45" />
      <div className="veil absolute inset-0" />

      <div
        data-hero-content
        className="relative mx-auto flex h-full max-w-[1300px] flex-col px-6 md:px-12"
      >
        {/* top meta row */}
        <div
          data-hero-fade
          className="flex items-center justify-between border-b border-background/15 pt-28 pb-5 md:pt-32"
        >
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-background/70">
            Coimbatore · Est. {studio.founded}
          </p>
          <p className="hidden text-[0.65rem] uppercase tracking-[0.28em] text-background/70 sm:block">
            {studio.title}
          </p>
        </div>

        {/* centre wordmark + tagline */}
        <div className="flex flex-1 flex-col justify-center">
          <SplitLines
            lines={["Aadesh"]}
            onScroll={false}
            delay={0.7}
            lineClassName="font-display text-[clamp(4.5rem,26vw,9rem)] leading-[0.8] text-background md:text-[16vw]"
          />
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <SplitLines
              lines={[studio.tagline]}
              onScroll={false}
              delay={1.15}
              className="mt-6 max-w-xl"
              lineClassName="font-display text-2xl font-semibold italic text-background/90 md:text-3xl"
            />

            <div
              data-hero-portrait
              className="hidden w-[220px] shrink-0 self-end overflow-hidden lg:block"
            >
              <img
                src={images.portraitAadesh}
                alt="Aadesh, interior designer, in his Coimbatore studio"
                width={1024}
                height={1280}
                className="img-edge h-[300px] w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-bronze bg-background/10 px-4 py-3 backdrop-blur-sm">
                <p className="text-xs uppercase tracking-[0.2em] text-background">Aadesh</p>
                <p className="text-[0.62rem] uppercase tracking-[0.18em] text-background/70">Principal</p>
              </div>
            </div>
          </div>
        </div>

        {/* bottom bar: CTAs, stats, scroll cue */}
        <div
          data-hero-fade
          className="flex flex-col gap-8 border-t border-background/15 py-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-wrap items-center gap-4">
            <ActionButton href="/projects" tone="invert">
              Explore our work
            </ActionButton>
            <ActionButton href="#contact" tone="invert">
              Start your project
            </ActionButton>
          </div>

          <div className="flex items-center gap-8 sm:gap-12">
            {[
              { v: "30+", k: "Years" },
              { v: "200+", k: "Projects" },
              { v: "Turnkey", k: "Delivery" },
            ].map((s) => (
              <div key={s.k}>
                <p className="tabular font-display text-2xl font-semibold text-background md:text-3xl">{s.v}</p>
                <p className="mt-1 text-[0.6rem] uppercase tracking-[0.24em] text-background/60">{s.k}</p>
              </div>
            ))}
          </div>

          <div className="hidden items-center gap-3 text-background/60 lg:flex">
            <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.25} />
            <span className="text-[0.6rem] uppercase tracking-[0.28em]">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
