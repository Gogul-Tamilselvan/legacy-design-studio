import { Reveal, RevealImage } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { images, studio } from "@/lib/site-data";

const points = [
  {
    n: "01",
    title: "The role he plays",
    body: "As Founder and Managing Director, he stays close to the work — owning execution, vendor partnerships and the final word on quality for every project we sign.",
  },
  {
    n: "02",
    title: "Experience earned on site",
    body: "Thirty years across the trade, from modest room renovations in the nineties to large turnkey homes and commercial fit-outs delivered end to end.",
  },
  {
    n: "03",
    title: "What he has built",
    body: "More than 200 completed projects, a trusted network of 60+ specialist craftsmen, and a client list that grows almost entirely by word of mouth.",
  },
  {
    n: "04",
    title: "The standard he holds",
    body: "No client should ever have to manage their own project. Build it right, hand it over on time, and let the finished work do the talking.",
  },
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
            Founder &amp; Managing Director · Since {studio.founded}
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_0.68fr] lg:gap-20">
          {/* Content */}
          <div>
            <SplitLines
              lines={["Ramanathan", "Subramanian"]}
              lineClassName="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl"
            />

            <Reveal className="mt-8 max-w-xl" y={20}>
              <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">
                It began with one carpenter, a single measuring tape and a rented workshop in Teynampet — and a
                promise to only hand over work he would live with himself.
              </p>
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

          {/* Portrait — sticky */}
          <div className="relative mb-6 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
            {/* Bronze frame accent */}
            <div className="absolute -right-3 -top-3 hidden h-full w-full border border-bronze/40 md:block" />
            <div className="relative">
              <RevealImage
                src={images.portraitFather}
                alt="Ramanathan Subramanian, founder and managing director of Aadesh Interiors"
                width={1024}
                height={1280}
                className="h-[52vh] min-h-[360px] w-full lg:h-[76vh] lg:min-h-0"
              />
            </div>
            <div className="mt-5 flex items-center gap-4">
              <span className="h-px flex-1 bg-bronze" />
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{years} years on site</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
