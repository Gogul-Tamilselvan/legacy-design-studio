import { Reveal } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";

interface PageHeroProps {
  eyebrow: string;
  lines: string[];
  intro?: string;
}

export function PageHero({ eyebrow, lines, intro }: PageHeroProps) {
  return (
    <section className="relative bg-background px-6 pb-16 pt-36 md:px-12 md:pb-24 md:pt-48">
      <div className="mx-auto max-w-[1300px]">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <SplitLines
          lines={lines}
          className="mt-6"
          lineClassName="font-display text-5xl font-semibold leading-[1.04] md:text-8xl"
        />
        {intro && (
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">{intro}</p>
          </Reveal>
        )}
        <Reveal delay={0.25}>
          <div className="mt-14 h-px w-full bg-border" />
        </Reveal>
      </div>
    </section>
  );
}
