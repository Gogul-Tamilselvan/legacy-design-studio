import { lazy, Suspense, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { ClientOnly } from "@/components/ClientOnly";
import { SplitLines } from "@/components/SplitLines";
import { studio, images } from "@/lib/site-data";

const HeroScene = lazy(() => import("@/components/three/HeroScene"));

export function Hero() {
  const ref = useRef<HTMLElement>(null);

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
      gsap.to("[data-hero-content]", {
        yPercent: 22,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      {/* WebGL backdrop, with the still image as SSR/mobile fallback */}
      <div className="absolute inset-0">
        <img
          src={images.heroInterior}
          alt="Warm minimal double-height living room designed by Aadesh Interiors at golden hour"
          width={1920}
          height={1088}
          className="h-full w-full object-cover"
        />
        <ClientOnly>
          <div className="absolute inset-0 hidden md:block">
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </div>
        </ClientOnly>
      </div>
      <div className="veil absolute inset-0" />

      <div
        data-hero-content
        className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-16 md:px-12 md:pb-20"
      >
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p data-hero-fade className="eyebrow">
              Chennai · Est. {studio.founded}
            </p>
            <SplitLines
              lines={["Aadesh"]}
              onScroll={false}
              delay={0.7}
              className="mt-5"
              lineClassName="font-display text-[19vw] leading-[0.82] text-background md:text-[11vw]"
            />
            <p data-hero-fade className="mt-6 text-sm uppercase tracking-[0.28em] text-background/70">
              {studio.title}
            </p>
            <SplitLines
              lines={[studio.tagline]}
              onScroll={false}
              delay={1.15}
              className="mt-6"
              lineClassName="font-display text-2xl font-light italic text-background/90 md:text-3xl"
            />

            <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-3 bg-background px-8 py-4 text-[0.7rem] uppercase tracking-[0.24em] text-foreground transition-colors duration-500 hover:bg-bronze hover:text-background"
              >
                Explore our work
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 border border-background/40 px-8 py-4 text-[0.7rem] uppercase tracking-[0.24em] text-background transition-colors duration-500 hover:border-background hover:bg-background/10"
              >
                Start your project
              </a>
            </div>
          </div>

          <div
            data-hero-portrait
            className="hidden w-[240px] shrink-0 overflow-hidden lg:block xl:w-[290px]"
          >
            <img
              src={images.portraitAadesh}
              alt="Aadesh, interior designer, in his Chennai studio"
              width={1024}
              height={1280}
              className="h-[360px] w-full object-cover xl:h-[420px]"
            />
            <div className="border-t border-bronze bg-background/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.2em] text-background">Aadesh</p>
              <p className="mt-1 text-[0.68rem] text-background/70">Principal Designer</p>
            </div>
          </div>
        </div>

        <div data-hero-fade className="mt-14 flex items-center gap-3 text-background/60">
          <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.25} />
          <span className="text-[0.65rem] uppercase tracking-[0.28em]">Scroll</span>
        </div>
      </div>
    </section>
  );
}
