"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

// Number of vertical background panels.
const PANELS = 8;

export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setDone(true);
        return;
      }

      const panels = gsap.utils.toArray<HTMLElement>("[data-loader-panel]");
      const tl = gsap.timeline({ onComplete: () => setDone(true) });

      // Background: vertical panels slide in, alternating top / bottom.
      tl.fromTo(
        panels,
        { yPercent: (i) => (i % 2 === 0 ? -100 : 100) },
        { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.06 },
      )
        // Logo fades in once the background is nearly filled.
        .fromTo(
          "[data-loader-mark]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.4",
        )
        .fromTo("[data-loader-rule]", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, "<0.1")
        // Hold, then reveal the site: logo out, panels retract alternately.
        .to("[data-loader-mark]", { opacity: 0, duration: 0.45, ease: "power2.in" }, "+=0.5")
        .to(
          panels,
          {
            yPercent: (i) => (i % 2 === 0 ? -100 : 100),
            duration: 0.9,
            ease: "power4.inOut",
            stagger: 0.05,
          },
          "<0.1",
        );
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden={done}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden ${
        done ? "pointer-events-none invisible" : ""
      }`}
    >
      {/* Vertical panel background */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: PANELS }).map((_, i) => (
          <div
            key={i}
            data-loader-panel
            className="h-full bg-ink"
            style={{ width: `${100 / PANELS}%` }}
          />
        ))}
      </div>

      {/* Centered logo on top */}
      <div data-loader-mark className="relative z-10 flex flex-col items-center">
        <Image
          src="/logo.webp"
          alt="Aadesh & Associates"
          width={2200}
          height={520}
          priority
          className="h-20 w-auto md:h-28"
        />
        <div data-loader-rule className="mt-8 h-px w-40 origin-left bg-bronze" />
      </div>
    </div>
  );
}
