"use client";

import type { ReactElement } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal, RevealImage } from "@/components/Reveal";
import { ActionButton } from "@/components/ActionButton";
import { process, studio } from "@/lib/site-data";
import type { Service } from "@/lib/site-data";

/* ═══════════════════════════════════════════════════════════════
   Service case-study page.

   A single professional, cohesive template drives every service so
   the 10 pages read as one considered family. The `service.layout`
   field only varies the HERO treatment (A–E) — the body below the
   hero is identical in structure, which keeps craft consistent
   while each page still opens with its own character.
   ═══════════════════════════════════════════════════════════════ */

/* ── Shared atoms ─────────────────────────────────────────────── */

function BackLink({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/services"
      className={`group inline-flex items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.24em] transition-colors duration-300 ${
        dark ? "text-background/60 hover:text-background" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.5} />
      All services
    </Link>
  );
}

/** Small "01 / 10" service pager — quiet context in the hero. */
function ServiceMeta({ service, dark = false }: { service: Service; dark?: boolean }) {
  const muted = dark ? "text-background/55" : "text-muted-foreground";
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.62rem] uppercase tracking-[0.26em] ${muted}`}>
      <span className="text-bronze">Service {service.n}</span>
      <span className={`hidden h-px w-8 sm:block ${dark ? "bg-background/25" : "bg-border"}`} />
      <span>{studio.name}</span>
      <span className={`hidden h-px w-8 sm:block ${dark ? "bg-background/25" : "bg-border"}`} />
      <span className="hidden sm:block">Est. {studio.founded}</span>
    </div>
  );
}

/* ── Hero treatments (A–E) ────────────────────────────────────── */

/** A — Full-bleed image hero with overlaid title. */
function HeroImageOverlay({ service }: { service: Service }) {
  return (
    <section className="relative h-[68vh] min-h-[460px] w-full overflow-hidden">
      <img src={service.image} alt={service.title} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/55" />
      <div className="veil absolute inset-0" />
      <div className="relative mx-auto flex h-full max-w-[1300px] flex-col justify-between px-6 pb-14 pt-32 md:px-12">
        <BackLink dark />
        <div>
          <ServiceMeta service={service} dark />
          <SplitLines
            lines={[service.title]}
            className="mt-5 max-w-4xl"
            lineClassName="font-display text-4xl font-semibold leading-[1.02] text-background md:text-7xl"
          />
          <Reveal delay={0.2} y={16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-background/80 md:text-lg">{service.tagline}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** B — Split hero: type left, framed image right. */
function HeroSplit({ service }: { service: Service }) {
  return (
    <section className="border-b border-border px-6 pb-16 pt-32 md:px-12 md:pb-20 md:pt-40">
      <div className="mx-auto max-w-[1300px]">
        <BackLink />
        <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <ServiceMeta service={service} />
            <SplitLines
              lines={[service.title]}
              className="mt-5"
              lineClassName="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.01em] md:text-6xl"
            />
            <Reveal delay={0.2} y={16}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/80 md:text-lg">{service.tagline}</p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative lg:justify-self-end">
            <div className="absolute -right-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <RevealImage src={service.image} alt={service.title} className="img-edge aspect-[4/3] w-full" priority />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** C — Dark editorial hero with oversized service number. */
function HeroDark({ service }: { service: Service }) {
  return (
    <section className="bg-ink px-6 pb-16 pt-32 text-background md:px-12 md:pb-20 md:pt-40">
      <div className="mx-auto max-w-[1300px]">
        <BackLink dark />
        <div className="mt-10 flex items-start gap-6 md:gap-12">
          <span className="tabular font-display text-6xl font-semibold leading-none text-background/15 md:text-[9rem]">
            {service.n}
          </span>
          <div className="pt-1">
            <ServiceMeta service={service} dark />
            <SplitLines
              lines={[service.title]}
              className="mt-4"
              lineClassName="font-display text-4xl font-semibold leading-[1.03] text-background md:text-6xl"
            />
          </div>
        </div>
        <Reveal delay={0.2} y={16}>
          <p className="mt-8 max-w-2xl font-display text-xl font-semibold italic leading-[1.4] text-bronze md:text-2xl">
            {service.tagline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** D — Type-led hero, tagline as the headline, title as a kicker. */
function HeroTypeLed({ service }: { service: Service }) {
  return (
    <section className="border-b border-border px-6 pb-16 pt-36 md:px-12 md:pb-20 md:pt-44">
      <div className="mx-auto max-w-[1100px]">
        <BackLink />
        <div className="mt-14">
          <ServiceMeta service={service} />
        </div>
        <SplitLines
          lines={[service.tagline]}
          className="mt-6"
          lineClassName="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.01em] md:text-[3.4rem] md:leading-[1.06]"
        />
        <div className="mt-10 flex items-center gap-4">
          <span className="h-px w-10 bg-bronze" />
          <span className="text-[0.68rem] uppercase tracking-[0.24em] text-bronze">{service.title}</span>
        </div>
      </div>
    </section>
  );
}

/** E — Compact hero above a full-width image band. */
function HeroBanner({ service }: { service: Service }) {
  return (
    <section className="border-b border-border pt-32 md:pt-40">
      <div className="mx-auto max-w-[1300px] px-6 md:px-12">
        <BackLink />
        <div className="mt-10 grid gap-8 pb-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <ServiceMeta service={service} />
            <SplitLines
              lines={[service.title]}
              className="mt-5"
              lineClassName="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.01em] md:text-6xl"
            />
          </div>
          <Reveal delay={0.2} y={16}>
            <p className="text-base leading-relaxed text-foreground/80 md:text-lg">{service.tagline}</p>
          </Reveal>
        </div>
      </div>
      <div className="px-6 md:px-12">
        <div className="mx-auto max-w-[1300px]">
          <RevealImage src={service.image} alt={service.title} className="img-edge aspect-[21/9]" priority />
        </div>
      </div>
    </section>
  );
}

const heroByLayout: Record<Service["layout"], (p: { service: Service }) => ReactElement> = {
  1: HeroImageOverlay,
  2: HeroSplit,
  3: HeroDark,
  4: HeroTypeLed,
  5: HeroBanner,
};

/* ── Shared body bands ────────────────────────────────────────── */

/** Intro + an "at a glance" spec rail. */
function Overview({ service }: { service: Service }) {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Overview</p>
          <p className="mt-6 text-lg leading-[1.85] text-foreground/85 md:text-xl">{service.intro}</p>
        </Reveal>

        <Reveal delay={0.1} className="lg:pt-1">
          <div className="border-t border-border pt-6">
            <p className="eyebrow">At a glance</p>
            <dl className="mt-6 space-y-4">
              <div className="flex items-baseline justify-between gap-6 border-b border-border/60 pb-4">
                <dt className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">Discipline</dt>
                <dd className="text-right text-sm text-foreground/85">{service.title}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-border/60 pb-4">
                <dt className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">Focus</dt>
                <dd className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-right">
                  {service.tags.map((t) => (
                    <span key={t} className="text-[0.68rem] uppercase tracking-[0.18em] text-clay">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6">
                <dt className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">Delivery</dt>
                <dd className="text-right text-sm text-foreground/85">One accountable studio, end to end</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Capabilities — the three feature pillars as a bordered grid. */
function Capabilities({ service }: { service: Service }) {
  return (
    <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex items-baseline gap-5 border-b border-border pb-5">
          <span className="font-display text-2xl font-semibold text-bronze">01</span>
          <p className="eyebrow">What this covers</p>
        </div>

        <Reveal className="mt-12 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3" items>
          {service.features.map((f, i) => (
            <div key={f.title} className="group bg-paper p-8 transition-colors duration-500 hover:bg-sand md:p-10">
              <div className="flex items-center gap-3">
                <span className="tabular font-display text-2xl font-semibold text-bronze">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-border transition-colors duration-500 group-hover:bg-bronze/50" />
              </div>
              <p className="mt-5 font-display text-xl font-semibold leading-tight text-ink">{f.title}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Gallery proof band — the studio's work for this discipline. */
function Gallery({ service }: { service: Service }) {
  return (
    <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex items-baseline gap-5 border-b border-border pb-5">
          <span className="font-display text-2xl font-semibold text-bronze">02</span>
          <p className="eyebrow">Selected work</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {service.gallery.map((src, i) => (
            <RevealImage
              key={i}
              src={src}
              alt={`${service.title} — view ${i + 1}`}
              className={`img-edge ${i === 0 ? "aspect-[4/5] md:col-span-2 md:aspect-[16/10]" : "aspect-[4/5]"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Deliverables — a numbered, framed spec rather than a bare list. */
function Deliverables({ service }: { service: Service }) {
  return (
    <section className="border-t border-border bg-sand px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-baseline gap-5 border-b border-ink/15 pb-5">
            <span className="font-display text-2xl font-semibold text-bronze">03</span>
            <p className="eyebrow">Deliverables</p>
          </div>
          <p className="mt-8 max-w-sm text-base leading-relaxed text-foreground/80">
            Every {service.title.toLowerCase()} engagement includes the following, defined and agreed before work begins.
          </p>
          <div className="mt-8">
            <ActionButton href="/contact">Enquire about this</ActionButton>
          </div>
        </div>

        <Reveal className="grid gap-px overflow-hidden border border-ink/12 bg-ink/12 sm:grid-cols-2" items stagger={0.05}>
          {service.deliverables.map((d, i) => (
            <div key={d} className="flex items-start gap-4 bg-sand p-6 md:p-7">
              <span className="tabular mt-0.5 text-[0.7rem] text-bronze">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={2} />
                <span className="text-[0.95rem] leading-snug text-foreground/90">{d}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Compact process ledger tying the service into the studio workflow. */
function ProcessStrip() {
  return (
    <section className="border-t border-border px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex items-baseline gap-5 border-b border-border pb-5">
          <span className="font-display text-2xl font-semibold text-bronze">04</span>
          <p className="eyebrow">How we deliver it</p>
        </div>

        <Reveal className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3" items stagger={0.04}>
          {process.map((p) => (
            <div key={p.n} className="group border-t border-border pt-5">
              <div className="flex items-center gap-3">
                <span className="tabular font-display text-lg font-semibold text-bronze">{p.n}</span>
                <span className="font-display text-lg font-semibold text-ink">{p.title}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Closing CTA. */
function CTA({ service }: { service: Service }) {
  return (
    <section className="bg-ink px-6 py-24 text-background md:px-12 md:py-32">
      <div className="mx-auto flex max-w-[1300px] flex-col items-start justify-between gap-10 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Ready when you are</p>
          <SplitLines
            lines={["Your wish,", "my design."]}
            className="mt-6"
            lineClassName="font-display text-4xl font-semibold leading-[1.05] text-background md:text-6xl"
          />
          <p className="mt-6 max-w-md text-base leading-relaxed text-background/70">
            Tell us about your space and we will map out how {service.title.toLowerCase()} would work for your project.
          </p>
        </div>
        <ActionButton href="/contact" tone="invert">
          Start your project
        </ActionButton>
      </div>
    </section>
  );
}

/* ── Composed page ────────────────────────────────────────────── */

export function ServiceLayout({ service }: { service: Service }) {
  const Hero = heroByLayout[service.layout] ?? HeroSplit;
  return (
    <article className="bg-paper">
      <Hero service={service} />
      <Overview service={service} />
      <Capabilities service={service} />
      <Gallery service={service} />
      <Deliverables service={service} />
      <ProcessStrip />
      <CTA service={service} />
    </article>
  );
}

/* ── Footer pager to the next service ─────────────────────────── */

export function ServiceFooterNav({ next }: { next: Service }) {
  return (
    <div className="mx-auto max-w-[1300px] px-6 md:px-12">
      <Link
        href={`/services/${next.slug}`}
        className="group flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="eyebrow">Next service</p>
          <p className="mt-4 font-display text-4xl font-semibold transition-colors duration-500 group-hover:text-bronze md:text-6xl">
            {next.title}
          </p>
        </div>
        <ArrowUpRight
          className="h-10 w-10 shrink-0 text-bronze transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2"
          strokeWidth={0.75}
        />
      </Link>
    </div>
  );
}
