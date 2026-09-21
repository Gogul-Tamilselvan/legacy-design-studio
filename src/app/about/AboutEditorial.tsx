"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { SplitLines } from "@/components/SplitLines";
import { Reveal, RevealImage } from "@/components/Reveal";
import { ActionButton } from "@/components/ActionButton";
import { images, studio, founder } from "@/lib/site-data";

const capabilities = [
  "Space planning & spatial flow",
  "Material and finish curation",
  "Lighting design",
  "Furniture & custom design",
  "Renovation & redesign",
  "Turnkey execution",
];

// Credentials shown in the founder dossier grid.
const credentials = [
  { n: "01", title: "Qualification", body: founder.qualification },
  { n: "02", title: "Experience", body: "Over 30 years of professional experience across residential, commercial and office interiors." },
  { n: "03", title: "Achievement", body: founder.achievement },
  { n: "04", title: "Approach", body: "Elegant, functional and personalised interiors, designed from the client's perspective on every project." },
];

const pillars = [
  { label: "Creativity", body: "A fresh, considered design response to every brief — never a repeated template." },
  { label: "Trust", body: "A relationship built on honesty, reliability and doing what was promised, every time." },
  { label: "Attention to detail", body: "The small decisions, resolved carefully, are what make a space feel complete." },
  { label: "Client-first", body: "Understanding what a client truly wants and designing the space around their life." },
];

export function AboutEditorial() {
  const ref = useRef<HTMLDivElement>(null);
  const now = new Date().getFullYear();
  const years = now - studio.founded;

  useGSAP(
    () => {
      initMotion();
      if (prefersReducedMotion()) return;
      gsap.to("[data-about-drift]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="bg-paper">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <header className="relative border-b border-border px-6 pb-12 pt-32 md:px-12 md:pb-14 md:pt-36">
        <div className="relative mx-auto max-w-[1300px]">
          {/* meta strip */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.62rem] uppercase tracking-[0.28em] text-muted-foreground">
            <span className="text-bronze">The Studio</span>
            <span className="hidden h-px w-8 bg-border sm:block" />
            <span>Est. {studio.founded} · Coimbatore</span>
            <span className="hidden h-px w-8 bg-border sm:block" />
            <span className="hidden sm:block">{founder.experience}</span>
          </div>

          <div className="mt-8 flex flex-col gap-8 md:mt-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            {/* Headline + intro */}
            <div className="max-w-2xl">
              <SplitLines
                lines={["Beautiful, functional", "and timeless spaces."]}
                lineClassName="font-display text-2xl font-semibold leading-[1.1] tracking-[-0.01em] sm:text-3xl md:text-4xl"
              />
              <Reveal delay={0.2} y={16}>
                <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-foreground/80 md:text-base">
                  The studio of {founder.name} — three decades of interior design built on creativity, quality
                  craftsmanship and the trust of over a thousand clients across Tamil Nadu.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <ActionButton href="/projects">View our work</ActionButton>
                  <ActionButton href="/contact">Start your project</ActionButton>
                </div>
              </Reveal>
            </div>

            {/* Compact founder badge — small, supporting, not a co-star */}
            <Reveal delay={0.15} className="flex items-center gap-4 lg:shrink-0 lg:pt-1">
              <RevealImage
                src={images.portraitAadesh}
                alt={`Portrait of ${founder.name}, ${founder.role} at Aadesh & Associates`}
                width={512}
                height={512}
                imgClassName="object-top"
                className="img-edge h-16 w-16 rounded-full md:h-20 md:w-20"
              />
              <div className="border-l border-bronze/40 pl-4">
                <p className="font-display text-base font-semibold leading-none text-ink">{founder.name}</p>
                <p className="mt-1.5 text-[0.58rem] uppercase tracking-[0.22em] text-bronze">{founder.role}</p>
              </div>
            </Reveal>
          </div>

          {/* Stat strip — thin baseline row */}
          <Reveal
            className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-border pt-6"
            items
          >
            {[
              { v: "30+", k: "Years of design" },
              { v: "1000+", k: "Clients served" },
              { v: "Tamil Nadu", k: "Trusted across" },
            ].map((s) => (
              <div key={s.k} className="flex items-baseline gap-2.5">
                <span className="tabular font-display text-xl font-semibold text-ink">{s.v}</span>
                <span className="text-[0.58rem] uppercase tracking-[0.22em] text-muted-foreground">{s.k}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </header>

      {/* ── Founder profile ──────────────────────────────────────── */}
      <section className="px-6 py-20 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          {/* Portrait column */}
          <div data-about-drift className="relative self-start lg:sticky lg:top-28">
            <div className="relative">
              <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
              <div className="relative aspect-[4/5] overflow-hidden">
                <RevealImage
                  src={images.portraitAadesh}
                  alt={`Portrait of ${founder.name}, ${founder.role} at Aadesh & Associates`}
                  width={1024}
                  height={1280}
                  className="img-edge h-full w-full"
                  imgClassName="object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8">
                  <div className="inline-flex flex-col rounded-2xl border border-white/25 bg-black/65 px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-xl backdrop-saturate-150">
                    <p className="font-display text-xl font-semibold leading-none text-white drop-shadow-sm md:text-2xl">
                      {founder.name}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d9a57a] animate-pulse" />
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#d9a57a]">
                        {founder.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Narrative column */}
          <div>
            <div className="flex items-baseline gap-5 border-b border-border pb-5">
              <span className="font-display text-2xl font-semibold text-bronze">01</span>
              <p className="eyebrow">The founder</p>
            </div>

            <SplitLines
              lines={[founder.name]}
              className="mt-10"
              lineClassName="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl"
            />
            <p className="mt-3 text-[0.72rem] uppercase tracking-[0.24em] text-bronze">{founder.role}</p>

            <Reveal className="mt-8 space-y-5" y={18}>
              <p className="text-lg leading-relaxed text-foreground/90">{founder.bio[0]}</p>
              <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{founder.bio[1]}</p>
              <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{founder.bio[2]}</p>
              <blockquote className="border-l-2 border-bronze pl-6 font-display text-2xl italic leading-relaxed text-ink md:text-3xl">
                “{founder.quote}”
              </blockquote>
            </Reveal>

            {/* Capabilities as a spec list */}
            <div className="mt-14 border-t border-border pt-8">
              <p className="eyebrow">What the studio does</p>
              <Reveal className="mt-5 grid gap-x-12 sm:grid-cols-2" items stagger={0.05}>
                {capabilities.map((s, i) => (
                  <div key={s} className="group flex items-baseline gap-4 border-b border-border/70 py-3.5">
                    <span className="tabular text-[0.7rem] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[0.92rem] text-foreground/85 transition-transform duration-300 group-hover:translate-x-1">
                      {s}
                    </span>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Certificate & Recognition ───────────────────────────────── */}
      <section className="border-t border-border bg-sand/30 px-6 py-20 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex items-baseline gap-5 border-b border-border pb-5">
            <span className="font-display text-2xl font-semibold text-bronze">02</span>
            <p className="eyebrow">Certification &amp; Recognition</p>
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {/* Master Diploma Certificate Plaque */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -left-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
              <div className="relative aspect-[3/4] overflow-hidden shadow-2xl">
                <RevealImage
                  src="/Certificate.jpeg"
                  alt="Aadesh A — Master Diploma in Interior Architecture & Design Certificate of Completion, Ideamax Institute of Design"
                  width={1086}
                  height={1448}
                  className="img-edge h-full w-full"
                  imgClassName="object-cover object-center"
                />
              </div>
            </div>

            {/* Certificate narrative & credentials */}
            <div className="flex flex-col justify-center">
              <SplitLines
                lines={["Certified mastery,", "recognised practice."]}
                lineClassName="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.01em] text-ink md:text-5xl"
              />
              <Reveal className="mt-6 space-y-4" y={18}>
                <p className="text-base leading-relaxed text-foreground/90 md:text-lg">
                  Behind every completed space is accredited qualification and proven technical mastery. Aadesh holds a{" "}
                  <strong className="font-semibold text-ink">
                    Master Diploma in Interior Architecture &amp; Design
                  </strong>{" "}
                  from Ideamax Institute of Design (500 hours intensive curriculum at Coimbatore, Reg. No. IMX2526VDS001).
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  This academic foundation pairs with over three decades of family heritage in turnkey execution — ensuring every
                  blueprint, custom joinery detail, and spatial flow meets the highest standards of architectural precision and aesthetic longevity.
                </p>
              </Reveal>

              {/* Verified Certificate Badges */}
              <Reveal className="mt-8 grid gap-4 sm:grid-cols-2" items stagger={0.08}>
                <div className="rounded-lg border border-border/80 bg-paper/60 p-5">
                  <div className="flex items-center gap-2 text-bronze">
                    <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em]">Certified Credential</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-ink">Master Diploma</p>
                  <p className="mt-1 text-xs text-muted-foreground">Interior Architecture &amp; Design · 500 Hrs</p>
                </div>

                <div className="rounded-lg border border-border/80 bg-paper/60 p-5">
                  <div className="flex items-center gap-2 text-bronze">
                    <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em]">Accredited Institute</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-semibold text-ink">Ideamax Institute of Design</p>
                  <p className="mt-1 text-xs text-muted-foreground">Registration No. IMX2526VDS001</p>
                </div>
              </Reveal>

              {/* Quote note */}
              <div className="mt-8 border-t border-border pt-5">
                <p className="font-display text-base font-medium italic text-ink">
                  &ldquo;Design Builds A Better Tomorrow — Inspire, Learn, Create, Transform.&rdquo;
                </p>
                <p className="mt-2 text-[0.62rem] uppercase tracking-[0.22em] text-bronze">
                  Ideamax Institute of Design · Official Certification
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Credentials (dark dossier) ───────────────────────────── */}
      <section className="bg-ink px-6 py-24 text-background md:px-12 md:py-36">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex items-end justify-between gap-6 border-b border-background/15 pb-8">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-2xl font-semibold text-bronze">03</span>
              <p className="eyebrow">Credentials</p>
            </div>
            <p className="hidden text-[0.68rem] uppercase tracking-[0.24em] text-background/50 sm:block">
              {studio.founded} — {now}
            </p>
          </div>

          <SplitLines
            lines={["Experience, creativity", "and personal involvement."]}
            className="mt-12 max-w-3xl"
            lineClassName="font-display text-4xl font-semibold leading-[1.08] text-background md:text-6xl"
          />

          <div className="mt-20 grid gap-px overflow-hidden border border-background/12 bg-background/12 sm:grid-cols-2">
            {credentials.map((c) => (
              <div key={c.n} className="bg-ink p-8 transition-colors duration-500 hover:bg-charcoal md:p-10">
                <span className="font-display text-2xl font-semibold text-bronze">{c.n}</span>
                <p className="mt-4 text-[0.8rem] uppercase tracking-[0.2em] text-background">{c.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-background/70">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values + CTA ─────────────────────────────────────────── */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-[1300px]">
          <div className="flex items-baseline gap-5 border-b border-border pb-5">
            <span className="font-display text-2xl font-semibold text-bronze">04</span>
            <p className="eyebrow">What the work is built on</p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.label} className="group bg-paper p-8 transition-colors duration-500 hover:bg-sand md:p-10">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-bronze transition-all duration-500 group-hover:w-10" />
                  <p className="eyebrow">{p.label}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-border pt-16 md:flex-row md:items-end">
            <SplitLines
              lines={["Your wish,", "my design."]}
              lineClassName="font-display text-4xl font-semibold leading-[1.05] md:text-6xl"
            />
            <ActionButton href="/contact">Start a conversation</ActionButton>
          </div>
        </div>
      </section>
    </div>
  );
}