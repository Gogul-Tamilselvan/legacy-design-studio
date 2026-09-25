import { Reveal } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { images, studio, founder } from "@/lib/site-data";

// Signature credentials shown as an inline meta rail beside the intro.
const credentials = [
  { k: "Role", v: "Founder of Amar & Associates" },
  { k: "Experience", v: "30+ years" },
  { k: "Trusted by", v: "1000+ clients" },
];

// The founder's guiding principles, as a tight numbered list.
const points = [
  { n: "01", title: "Creativity", body: "A fresh, considered design response to every brief he takes on." },
  { n: "02", title: "Craftsmanship", body: "Quality workmanship and attention to detail on every project." },
  { n: "03", title: "Client-first", body: "Designing from the client's perspective, understanding what they truly want." },
];

export function Father() {
  const years = new Date().getFullYear() - studio.founded;

  return (
    <section
      id="legacy"
      className="relative flex min-h-screen flex-col justify-center bg-sand px-6 py-20 md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Section header */}
        <div className="flex items-end justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">02</span>
            <p className="eyebrow">Founder</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">
            {studio.founded} · {years} years of practice
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-20 md:mt-16">
          {/* Content column */}
          <div className="order-2 flex flex-col justify-center lg:order-none">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-bronze" />
                <p className="text-[0.68rem] uppercase tracking-[0.24em] text-bronze">
                  The generation that built the foundation
                </p>
              </div>
            </Reveal>

            <SplitLines
              lines={["Amarnath Prasad"]}
              className="mt-6"
              lineClassName="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl"
            />

            <Reveal className="mt-8" y={20}>
              <p className="max-w-xl text-lg leading-relaxed text-foreground/90 md:text-xl">
                With over 30 years of experience, Amarnath Prasad founded the practice on creativity, quality
                craftsmanship and a deep commitment to understanding his clients&apos; needs.
              </p>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
                Over the years he earned the trust of 1000+ clients, creating interiors that are elegant, functional and
                personalised — his greatest achievement being the lasting relationships built through decades of
                dedicated work.
              </p>
            </Reveal>

            {/* Signature quote */}
            <Reveal className="mt-8" y={16}>
              <blockquote className="border-l-2 border-bronze pl-6">
                <p className="font-display text-xl font-semibold italic leading-snug text-foreground md:text-2xl">
                  &ldquo;{founder.quote}&rdquo;
                </p>
              </blockquote>
            </Reveal>

            {/* Credential rail */}
            <Reveal className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-8" items stagger={0.06}>
              {credentials.map((c) => (
                <div key={c.k}>
                  <p className="text-[0.6rem] uppercase tracking-[0.24em] text-bronze">{c.k}</p>
                  <p className="mt-2 text-sm font-medium leading-snug text-foreground">{c.v}</p>
                </div>
              ))}
            </Reveal>

            {/* Guiding principles — numbered spec list */}
            <div className="mt-10 border-t border-border pt-8">
              <p className="eyebrow">What guides his work</p>
              <Reveal className="mt-6 grid gap-x-10 sm:grid-cols-3" items stagger={0.05}>
                {points.map((p) => (
                  <div key={p.n} className="border-t border-border/60 pt-4">
                    <span className="tabular font-display text-lg font-semibold text-bronze">{p.n}</span>
                    <p className="mt-2 text-[0.78rem] uppercase tracking-[0.18em] text-foreground">{p.title}</p>
                    <p className="mt-2 text-[0.85rem] leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>

          {/* Portrait — first on mobile, sticky right column on desktop */}
          <div className="relative order-1 mb-2 lg:order-none lg:mb-0 lg:sticky lg:top-28 lg:self-start">
            <div className="absolute -right-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative aspect-[4/5] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.portraitFather}
                alt="Amarnath Prasad, founder of Amar & Associates"
                width={1024}
                height={1280}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-6 md:p-8">
                <div className="inline-flex flex-col rounded-2xl border border-white/25 bg-black/65 px-5 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] backdrop-blur-xl backdrop-saturate-150">
                  <p className="font-display text-xl font-semibold leading-none text-white drop-shadow-sm md:text-2xl">
                    Amarnath Prasad
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d9a57a] animate-pulse" />
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#d9a57a]">
                      Founder of Amar & Associates
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
