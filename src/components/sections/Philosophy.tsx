"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { images } from "@/lib/site-data";

const statement =
  "Functionality, aesthetics, comfort and identity are not four goals. They are one. Every space we design begins with how a person actually moves through their day — and ends with an interior that still feels correct ten years later.";

export function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const words = statement.split(" ");

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) {
        gsap.set("[data-word]", { opacity: 1 });
        return;
      }
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.4,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 75%", scrub: 0.6 },
        },
      );
      gsap.to("[data-philo-bg]", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink px-6 py-32 md:px-12 md:py-48">
      <img
        data-philo-bg
        src={images.detailJoinery}
        alt="Detail of fluted oak joinery meeting a bronze reveal"
        loading="lazy"
        className="absolute inset-0 h-[125%] w-full scale-105 object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-ink/45" />
      <div className="relative mx-auto max-w-5xl">
        <p className="eyebrow">Design philosophy</p>
        <p className="mt-8 font-display text-3xl font-semibold leading-[1.28] text-background md:text-[3.2rem] md:leading-[1.22]">
          {words.map((w, i) => (
            <span key={i} data-word className="inline-block">
              {w}
              {"\u00A0"}
            </span>
          ))}
        </p>
        <div className="mt-14 grid gap-8 border-t border-background/20 pt-10 sm:grid-cols-4">
          {["Functionality", "Aesthetics", "Comfort", "Identity"].map((p) => (
            <p key={p} className="text-xs uppercase tracking-[0.22em] text-background/70">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
