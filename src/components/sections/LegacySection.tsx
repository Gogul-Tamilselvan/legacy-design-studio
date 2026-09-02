import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion, isCoarseOrSmall } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { images } from "@/lib/site-data";

export function LegacySection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion() || isCoarseOrSmall()) return;

      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom bottom", scrub: 1 },
        })
        .fromTo(
          "[data-panel='left']",
          { xPercent: -14, rotateY: 16, z: -180, opacity: 0.65 },
          { xPercent: 0, rotateY: 0, z: 0, opacity: 1, ease: "power2.out" },
          0,
        )
        .fromTo(
          "[data-panel='right']",
          { xPercent: 14, rotateY: -16, z: -180, opacity: 0.65 },
          { xPercent: 0, rotateY: 0, z: 0, opacity: 1, ease: "power2.out" },
          0,
        );

      gsap.to("[data-legacy-word]", {
        xPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink px-6 py-28 text-background md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-2xl">
          <p className="eyebrow">Our legacy</p>
          <SplitLines
            lines={["Experience that built", "the foundation.", "A new generation", "shaping its future."]}
            className="mt-6"
            lineClassName="font-display text-4xl font-light leading-[1.06] text-background md:text-6xl"
          />
        </div>

        <div
          className="mt-20 grid gap-6 md:grid-cols-2 md:gap-10"
          style={{ perspective: "1400px" }}
        >
          <figure data-panel="left" className="overflow-hidden [transform-style:preserve-3d]">
            <img
              src={images.portraitFather}
              alt="Ramanathan Subramanian, founder"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-[420px] w-full object-cover md:h-[560px]"
            />
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-background/20 pt-4">
              <span className="font-display text-2xl">Ramanathan</span>
              <span className="text-[0.68rem] uppercase tracking-[0.22em] text-background/60">Experience</span>
            </figcaption>
          </figure>
          <figure data-panel="right" className="overflow-hidden [transform-style:preserve-3d] md:mt-20">
            <img
              src={images.portraitAadesh}
              alt="Aadesh, principal designer"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-[420px] w-full object-cover md:h-[560px]"
            />
            <figcaption className="mt-4 flex items-baseline justify-between border-t border-background/20 pt-4">
              <span className="font-display text-2xl">Aadesh</span>
              <span className="text-[0.68rem] uppercase tracking-[0.22em] text-background/60">Vision</span>
            </figcaption>
          </figure>
        </div>

        <p
          data-legacy-word
          className="pointer-events-none mt-20 whitespace-nowrap font-display text-[16vw] leading-none text-background/10"
        >
          Experience × Vision × Design
        </p>

        <Reveal className="mt-10 grid gap-10 border-t border-background/15 pt-12 md:grid-cols-3" items>
          <div>
            <p className="eyebrow">Trust</p>
            <p className="mt-3 text-sm leading-relaxed text-background/70">
              Two generations personally accountable for every site. You always speak to a principal, never a
              coordinator.
            </p>
          </div>
          <div>
            <p className="eyebrow">Continuity</p>
            <p className="mt-3 text-sm leading-relaxed text-background/70">
              The same craftsmen network we have worked with for two decades still executes our joinery, plaster and
              metalwork.
            </p>
          </div>
          <div>
            <p className="eyebrow">Future growth</p>
            <p className="mt-3 text-sm leading-relaxed text-background/70">
              Contemporary design thinking, 3D visualization and digital project management layered onto thirty years of
              site instinct.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
