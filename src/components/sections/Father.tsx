import { Reveal, RevealImage } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { images, studio, founder } from "@/lib/site-data";

const points = [
  {
    n: "01",
    title: "Interior Designer & Founder",
    body: "Founder of Amar & Associates and a highly experienced interior designer, personally involved in the work he takes on.",
  },
  {
    n: "02",
    title: "30+ years of experience",
    body: "Over three decades in interior design, with a career built on creativity, quality craftsmanship and a strong commitment to understanding his clients' needs.",
  },
  {
    n: "03",
    title: "Trusted by 1000+ clients",
    body: "Recognised by more than a thousand clients as one of the best interior designers in Tamil Nadu, through decades of trusted work, creativity, quality and client satisfaction.",
  },
  {
    n: "04",
    title: "His greatest achievement",
    body: "The lasting relationships and satisfaction he has built with his clients through decades of dedicated work — interiors that are elegant, functional and personalised.",
  },
];

const stats = [
  { v: "30+", k: "Years" },
  { v: "1000+", k: "Clients" },
  { v: "Amar", k: "& Associates" },
];

export function Father() {
  const years = new Date().getFullYear() - studio.founded;

  return (
    <section id="legacy" className="relative bg-sand px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Section header */}
        <div className="flex items-end justify-between gap-6 border-b border-border pb-8">
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">02</span>
            <p className="eyebrow">Founder</p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:block">
            Interior Designer &amp; Founder · Amar &amp; Associates
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_0.7fr] lg:gap-20">
          {/* Content */}
          <div className="order-2 lg:order-none">
            {/* kicker */}
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-bronze" />
                <p className="text-[0.68rem] uppercase tracking-[0.24em] text-bronze">
                  The generation that built the foundation
                </p>
              </div>
            </Reveal>

            <SplitLines
              lines={["Amarnath", "Prasad"]}
              className="mt-6"
              lineClassName="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl"
            />

            <Reveal className="mt-8 max-w-xl" y={20}>
              <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">
                With over 30 years of experience in interior design, Amarnath Prasad is a highly experienced designer
                and the founder of Amar &amp; Associates. His career has been built on creativity, quality craftsmanship
                and a strong commitment to understanding his clients&apos; needs.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                Over the years, he has earned the trust and appreciation of 1000+ clients, creating interiors that are
                elegant, functional and personalised. His greatest achievement is the lasting relationships and
                satisfaction he has built with his clients through decades of dedicated work.
              </p>
            </Reveal>

            {/* Signature quote */}
            <Reveal className="mt-10" y={16}>
              <blockquote className="border-l-2 border-bronze pl-6">
                <p className="font-display text-2xl font-semibold italic leading-snug text-foreground md:text-3xl">
                  &ldquo;{founder.quote}&rdquo;
                </p>
              </blockquote>
            </Reveal>

            {/* Points — single column */}
            <div className="mt-12 border-t border-border pt-4">
              <Reveal className="flex flex-col" items stagger={0.06}>
                {points.map((p) => (
                  <div key={p.n} className="group flex gap-6 border-b border-border/70 py-7">
                    <span className="font-display text-3xl font-semibold leading-none text-bronze transition-transform duration-500 group-hover:-translate-y-0.5">
                      {p.n}
                    </span>
                    <div className="border-l border-transparent pl-0 transition-all duration-500 group-hover:border-bronze group-hover:pl-5">
                      <p className="text-[0.8rem] uppercase tracking-[0.2em] text-foreground transition-colors duration-500 group-hover:text-bronze">
                        {p.title}
                      </p>
                      <p className="mt-2.5 max-w-md text-[0.88rem] leading-relaxed text-muted-foreground">{p.body}</p>
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>

          {/* Portrait — first on mobile, sticky right column on desktop */}
          <div className="relative order-1 mb-2 lg:order-none lg:mb-0 lg:sticky lg:top-24 lg:self-start">
            {/* Bronze frame accent */}
            <div className="absolute -right-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative overflow-hidden">
              <RevealImage
                src={images.portraitFather}
                alt="Amarnath Prasad, interior designer and founder of Amar & Associates"
                width={1024}
                height={1280}
                className="h-[52vh] min-h-[360px] w-full lg:h-[80vh] lg:min-h-0"
              />
              {/* Name plate */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent p-6">
                <div>
                  <p className="font-display text-xl font-semibold leading-none text-background md:text-2xl">
                    {founder.name}
                  </p>
                  <p className="mt-2 text-[0.6rem] uppercase tracking-[0.24em] text-background/75">
                    Founder · Amar &amp; Associates
                  </p>
                </div>
              </div>
            </div>

            {/* Credential strip under the portrait */}
            <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden border border-border bg-border">
              {stats.map((s) => (
                <div key={s.k} className="bg-sand px-2 py-4 text-center sm:px-4">
                  <p className="tabular font-display text-xl font-semibold leading-none text-foreground sm:text-2xl md:text-3xl">
                    {s.v}
                  </p>
                  <p className="mt-1.5 text-[0.5rem] uppercase tracking-[0.14em] text-muted-foreground sm:text-[0.55rem] sm:tracking-[0.18em]">
                    {s.k}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-4">
              <span className="h-px flex-1 bg-bronze" />
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{years} years on site</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
