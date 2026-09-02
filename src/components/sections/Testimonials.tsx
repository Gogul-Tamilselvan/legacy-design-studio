import { useEffect, useState } from "react";
import { SplitLines } from "@/components/SplitLines";
import { testimonials } from "@/lib/site-data";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-sand px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <p className="eyebrow">Clients</p>
        <SplitLines
          lines={["In their words"]}
          className="mt-5"
          lineClassName="font-display text-5xl font-light md:text-6xl"
        />

        <div className="relative mt-16 min-h-[280px] md:min-h-[240px]">
          {testimonials.map((t, i) => (
            <blockquote
              key={t.name}
              className={`absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                index === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
              }`}
            >
              <p className="max-w-4xl font-display text-2xl font-light italic leading-[1.4] md:text-4xl">
                “{t.quote}”
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-bronze" />
                <span className="text-xs uppercase tracking-[0.2em]">{t.name}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t.project}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 flex gap-3">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial from ${t.name}`}
              className={`h-px w-14 transition-colors duration-500 ${index === i ? "bg-bronze" : "bg-foreground/25"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
