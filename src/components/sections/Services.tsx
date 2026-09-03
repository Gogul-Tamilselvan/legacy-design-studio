"use client";

import { useRef, useState } from "react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site-data";

export function Services() {
  const [active, setActive] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = previewRef.current;
    if (!el) return;
    const rx = (e.clientY / window.innerHeight - 0.5) * -10;
    const ry = (e.clientX / window.innerWidth - 0.5) * 12;
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  return (
    <section id="services" className="bg-background px-6 py-28 md:px-12 md:py-40" onMouseMove={onMove}>
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">What we do</p>
            <SplitLines
              lines={["Services"]}
              className="mt-5"
              lineClassName="font-display text-5xl font-semibold md:text-7xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Twelve disciplines, one accountable team. We take a space from first conversation to final styling without
            handing you off to anyone else.
          </p>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="border-t border-border" items stagger={0.05}>
            {services.map((s, i) => (
              <button
                key={s.n}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group grid w-full grid-cols-[auto_1fr] items-start gap-6 border-b border-border py-6 text-left transition-colors duration-500 ${
                  active === i ? "bg-sand" : "hover:bg-sand/60"
                }`}
              >
                <span className="pl-2 font-display text-lg text-bronze md:pl-4">{s.n}</span>
                <span className="pr-2 md:pr-6">
                  <span className="block font-display text-2xl font-semibold md:text-3xl">{s.title}</span>
                  <span
                    className={`mt-2 block max-w-xl text-sm leading-relaxed text-muted-foreground transition-all duration-500 ${
                      active === i ? "max-h-24 opacity-100" : "max-h-0 overflow-hidden opacity-0 lg:max-h-0"
                    }`}
                  >
                    {s.body}
                  </span>
                </span>
              </button>
            ))}
          </Reveal>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div
                ref={previewRef}
                className="relative aspect-[4/5] w-full overflow-hidden transition-transform duration-500 ease-out will-change-transform"
              >
                {services.map((s, i) => (
                  <img
                    key={s.n}
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active === i ? "scale-100 opacity-100" : "scale-105 opacity-0"
                    }`}
                  />
                ))}
                <div className="absolute inset-x-0 bottom-0 veil p-6">
                  <p className="font-display text-2xl text-background">{services[active]!.title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
