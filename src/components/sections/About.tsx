import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion, isCoarseOrSmall } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { images, credentials } from "@/lib/site-data";

const strengths = [
  "Space planning & spatial flow",
  "Material and finish curation",
  "Lighting design",
  "Bespoke joinery detailing",
  "3D visualization",
  "Turnkey execution",
];

export function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion() || isCoarseOrSmall()) return;
      gsap.to("[data-about-img]", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section id="about" ref={ref} className="relative bg-background px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[0.85fr_1fr] lg:gap-24">
        <div className="relative">
          <div className="overflow-hidden">
            <img
              data-about-img
              src={images.portraitAadesh}
              alt="Portrait of Aadesh, principal interior designer"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-[520px] w-full scale-110 object-cover md:h-[700px]"
            />
          </div>
          <div className="absolute -bottom-8 left-6 hidden bg-background px-8 py-6 shadow-[var(--shadow-soft)] md:block">
            <p className="font-display text-5xl font-light">12</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">Years designing</p>
          </div>
        </div>

        <div className="lg:pt-10">
          <p className="eyebrow">About the designer</p>
          <SplitLines
            lines={["I do not decorate", "rooms. I design", "the way you live."]}
            className="mt-6"
            lineClassName="font-display text-4xl font-light leading-[1.06] md:text-6xl"
          />

          <Reveal className="mt-10 space-y-6 text-[0.95rem] leading-relaxed text-muted-foreground" items>
            <p>
              I grew up on construction sites. My father would take me along on Sunday inspections, and while he checked
              plumb lines and joinery gaps, I was drawing the rooms in the margins of his site register. Interior design
              was never a career decision — it was the only language I already spoke.
            </p>
            <p>
              After formal training in interior design and a short residency studying spatial design in Milan, I came
              back to Chennai to join the family practice. What I brought back was not a style but a discipline: design
              the plan first, choose the finishes last, and never let an image win over how a space actually functions.
            </p>
            <p>
              My philosophy is simple. A well-designed interior should be quiet on the first visit and rewarding on the
              hundredth. It should hold light well, age gracefully, and belong unmistakably to the person who lives in
              it — not to a catalogue, not to a trend, and not to me.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Expertise</p>
              <Reveal className="mt-5 space-y-3" items stagger={0.06}>
                {strengths.map((s) => (
                  <p key={s} className="flex items-baseline gap-3 text-sm">
                    <span className="h-px w-4 shrink-0 translate-y-[-4px] bg-bronze" />
                    {s}
                  </p>
                ))}
              </Reveal>
            </div>
            <div>
              <p className="eyebrow">Qualifications</p>
              <Reveal className="mt-5 space-y-3" items stagger={0.06}>
                {credentials.map((c) => (
                  <p key={c} className="text-sm leading-relaxed text-muted-foreground">
                    {c}
                  </p>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
