import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function initMotion() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  registered = true;

  // During HMR, stale ScrollTriggers can linger in GSAP's internal list and
  // corrupt the next refresh ("Cannot read properties of undefined (reading 'end')").
  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      registered = false;
    });
  }
}


export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCoarseOrSmall() {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
}

export { gsap, ScrollTrigger };
