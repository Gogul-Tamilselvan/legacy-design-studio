import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion, isCoarseOrSmall } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { process } from "@/lib/site-data";

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      initMotion();
      const track = trackRef.current;
      if (!track || prefersReducedMotion() || isCoarseOrSmall()) return;

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        },
      });

      gsap.to("[data-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          scrub: true,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <section id="process" ref={ref} className="relative overflow-hidden bg-sand py-24 md:h-[100svh] md:py-0">
      <div className="flex h-full flex-col justify-center px-6 md:px-12">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">How we work</p>
              <SplitLines
                lines={["Our process"]}
                className="mt-4"
                lineClassName="font-display text-5xl font-light md:text-6xl"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Six stages, each with a defined deliverable and a sign-off. You always know exactly where your project
              stands.
            </p>
          </div>

          <div className="mt-8 hidden h-px w-full bg-border md:block">
            <div data-progress className="h-px w-full origin-left scale-x-0 bg-bronze" />
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <div
            ref={trackRef}
            className="flex flex-col gap-6 md:w-max md:flex-row md:gap-10 md:pl-[max(3rem,calc((100vw-1600px)/2+3rem))] md:pr-24"
          >
            {process.map((p) => (
              <Reveal key={p.n} className="md:w-[380px] md:shrink-0">
                <article className="group h-full border-t border-foreground/25 bg-background/60 p-8 transition-colors duration-500 hover:bg-background md:h-[340px]">
                  <p className="font-display text-6xl font-light text-bronze">{p.n}</p>
                  <h3 className="mt-8 font-display text-3xl font-light">{p.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
