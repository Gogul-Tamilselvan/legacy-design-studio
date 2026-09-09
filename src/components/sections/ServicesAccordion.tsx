"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { gsap, initMotion, prefersReducedMotion, isCoarseOrSmall } from "@/lib/motion";
import { services } from "@/lib/site-data";

/**
 * Horizontal scroll gallery of services. As the page scrolls, the section is
 * pinned and the card track translates right→left until every card has passed,
 * then the page continues scrolling normally.
 *
 * On touch / small screens (and with reduced motion) it degrades to a native
 * horizontal swipe strip — no pinning — which is the correct mobile UX.
 */
export function ServicesAccordion() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      initMotion();
      const pin = pinRef.current;
      const track = trackRef.current;
      if (!pin || !track) return;

      // Native swipe strip on touch/small screens or reduced motion. Clear any
      // transform a previous (desktop-width) run may have left on the track so
      // the native scroll strip starts cleanly from the left.
      if (isCoarseOrSmall() || prefersReducedMotion()) {
        gsap.set(track, { clearProps: "transform,willChange" });
        track.scrollLeft = 0;
        return;
      }

      // Distance the track must travel: its full width minus one viewport.
      const getDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          // Scroll length equals the horizontal distance, so 1px of vertical
          // scroll ≈ 1px of horizontal movement.
          end: () => "+=" + getDistance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="services" className="bg-background text-foreground">
      {/* Pinned viewport. On md+ the whole block (header + track) pins together
          and the track slides across. On touch/small it becomes a native
          horizontal swipe strip with a normal static header. */}
      <div
        ref={pinRef}
        className="flex flex-col justify-center py-20 md:h-screen md:justify-center md:overflow-hidden md:py-0"
      >
        {/* Header */}
        <div className="mx-auto w-full max-w-[1300px] px-6 md:px-12">
          <div className="text-center">
            <Reveal>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                · Services · Scope of work ·
              </p>
            </Reveal>
            <SplitLines
              lines={["Everything under one roof."]}
              className="mt-5"
              lineClassName="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl"
            />
            <Reveal>
              <p className="mt-5 text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">
                Scroll to explore all {services.length} services →
              </p>
            </Reveal>
          </div>
        </div>

        {/* Card track.
            Mobile: native horizontal swipe strip (scroll sideways).
            md+: a horizontal flex track that the pinned scroll slides across. */}
        <div className="mt-10 md:mt-14">
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 md:snap-none md:overflow-visible md:px-12 md:pb-0 md:will-change-transform"
          >
            {services.map((s) => (
              <article
                key={s.n}
                className="group relative flex h-[440px] w-[82vw] flex-none snap-start flex-col justify-between overflow-hidden rounded-2xl border border-border bg-sand p-7 transition-colors duration-500 hover:border-bronze sm:w-[60vw] md:h-[56vh] md:w-[44vw] md:p-8 lg:w-[32vw] xl:w-[28vw]"
              >
                {/* top: index + title */}
                <header className="relative z-10">
                  <span className="font-display text-xs tracking-[0.1em] text-bronze md:text-sm">
                    {s.n} /
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-3xl">
                    {s.title}
                  </h3>
                </header>

                {/* middle: image */}
                <div className="relative z-10 my-6 aspect-[16/10] w-full overflow-hidden rounded-lg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>

                {/* bottom: copy + tags */}
                <div className="relative z-10">
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-background px-3 py-1 text-[0.66rem] uppercase tracking-[0.14em] text-foreground/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
