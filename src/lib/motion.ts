import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register at MODULE SCOPE on the client so ScrollTrigger is fully wired to the
// gsap core BEFORE any component's useGSAP layout effect runs. Registering
// inside a component's layout effect and then calling gsap.fromTo({ scrollTrigger })
// in the same synchronous tick creates a race: the ScrollTrigger record's
// internal `.end` bound isn't computed yet, so the tween crashes with
// "Cannot read properties of undefined (reading 'end')". React StrictMode's
// double-invocation of layout effects makes that race fire reliably.
// gsap.registerPlugin de-dupes internally, so this is safe to run once here.
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

// Kept as a no-throw safety net for any code path that imports a fresh module
// copy (e.g. under Turbopack HMR). Idempotent thanks to registerPlugin de-dup.
export function initMotion() {
  if (typeof window === "undefined") return;
  gsap.registerPlugin(useGSAP, ScrollTrigger);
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
