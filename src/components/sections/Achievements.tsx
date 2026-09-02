import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { achievements } from "@/lib/site-data";

export function Achievements() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initMotion();
      const nodes = gsap.utils.toArray<HTMLElement>("[data-count]");
      nodes.forEach((node) => {
        const target = Number(node.dataset["count"]);
        if (prefersReducedMotion()) {
          node.textContent = String(target);
          return;
        }
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 88%", once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(obj.v));
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="border-y border-border bg-background px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((a) => (
          <div key={a.label} className="border-t border-foreground/20 pt-6">
            <p className="font-display text-6xl font-light md:text-7xl">
              <span data-count={a.value}>0</span>
              <span className="text-bronze">{a.suffix}</span>
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">{a.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
