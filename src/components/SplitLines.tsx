"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";

/**
 * Masked line-by-line reveal. Pass an array of strings; each renders in its own
 * overflow-hidden row and rises into view.
 */
export function SplitLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  onScroll = true,
}: {
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  onScroll?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      initMotion();
      const el = ref.current;
      if (!el) return;
      const targets = el.querySelectorAll("[data-line]");
      if (prefersReducedMotion()) {
        gsap.set(targets, { yPercent: 0, opacity: 1 });
        return;
      }

      // Keep lines hidden up front, then build the scroll-reveal on the next
      // frame. Deferring one frame lets ScrollTrigger finish wiring its record
      // (start/end) before the tween attaches to it — creating the tween in the
      // same synchronous tick as registration crashes with
      // "Cannot read properties of undefined (reading 'end')" under Turbopack
      // HMR / first paint. Behaviour is otherwise identical to before.
      gsap.set(targets, { yPercent: 115, opacity: 0 });

      let tween: gsap.core.Tween | null = null;
      const id = requestAnimationFrame(() => {
        tween = gsap.fromTo(
          targets,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.25,
            delay,
            stagger: 0.1,
            ease: "power4.out",
            ...(onScroll ? { scrollTrigger: { trigger: el, start: "top 88%", once: true } } : {}),
          },
        );
      });

      return () => {
        cancelAnimationFrame(id);
        tween?.scrollTrigger?.kill();
        tween?.kill();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <span data-line className={`block ${lineClassName}`}>
            {line}
          </span>
        </span>
      ))}
    </div>
  );
}
