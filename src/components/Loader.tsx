import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        setDone(true);
        return;
      }
      const tl = gsap.timeline({ onComplete: () => setDone(true) });
      tl.fromTo("[data-loader-mark]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" })
        .fromTo("[data-loader-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.2)
        .to("[data-loader-mark]", { opacity: 0, duration: 0.5, ease: "power2.in" }, 1.5)
        .to(ref.current, { yPercent: -100, duration: 1.05, ease: "power4.inOut" }, 1.7);
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink">
      <div data-loader-mark className="text-center">
        <p className="font-display text-5xl font-light text-background md:text-6xl">Aadesh</p>
        <p className="eyebrow mt-3">Interior Design & Spaces</p>
      </div>
      <div data-loader-rule className="mt-10 h-px w-40 origin-left bg-bronze" />
    </div>
  );
}
